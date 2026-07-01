// scripts/generate-routes.js
const fs = require('fs');
const path = require('path');
const axios = require('axios');
require('dotenv').config();

function slugifyTeamPath(title) {
  return String(title || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9\s/-]+/g, '')
    .replace(/[\s/]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

async function fetchAllCoaches(apiBaseUrl) {
  let allCoaches = [];
  let currentPage = 1;
  let lastPage = 1;

  do {
    const response = await axios.get(`${apiBaseUrl}/coaches/all?page=${currentPage}`);

    if (!response.data || !response.data.status) {
      console.error('Failed to fetch coaches:', response.data);
      break;
    }

    const pageData = response.data.data;
    if (pageData && pageData.data && Array.isArray(pageData.data)) {
      allCoaches = allCoaches.concat(pageData.data);
      lastPage = pageData.last_page || 1;
      console.log(`Fetched coaches page ${currentPage} of ${lastPage} (${pageData.data.length} entries)`);
    } else {
      console.warn('Unexpected coach response structure on page', currentPage);
      break;
    }

    currentPage++;
  } while (currentPage <= lastPage);

  return allCoaches.filter((coach) => coach && coach.slug);
}

async function fetchTeamRoutes(apiBaseUrl) {
  const [coachResponse, categoriesResponse] = await Promise.all([
    fetchAllCoaches(apiBaseUrl),
    axios.get(`${apiBaseUrl}/coaches/categories`),
  ]);

  const categoryTitles = Array.isArray(categoriesResponse.data?.categories)
    ? categoriesResponse.data.categories
        .map((category) => (category && typeof category.title === 'string' ? category.title : null))
        .filter(Boolean)
    : [];

  const routes = new Set();
  routes.add('/team-all-classes');

  for (const coach of coachResponse) {
    routes.add(`/team-all-classes/${coach.slug}`);

    const coachCategoryTitle = String(coach.category_title || '');
    for (const title of categoryTitles) {
      const categoryPath = `/team-${slugifyTeamPath(title)}`;
      routes.add(categoryPath);
      if (coachCategoryTitle.includes(title)) {
        routes.add(`${categoryPath}/${coach.slug}`);
      }
    }
  }

  return [...routes];
}

async function main() {
  try {
    // Use the API base URL from environment variables
    const apiBaseUrl = process.env.REACT_APP_ADMIN_API_BASE_URL || 'https://admin.perpetua.ie/api';
    
    console.log('Fetching blog posts from:', apiBaseUrl);
    
    let allBlogs = [];
    let currentPage = 1;
    let lastPage = 1;
    
    // Fetch all pages of blog posts
    do {
      const response = await axios.get(`${apiBaseUrl}/blogs/all?page=${currentPage}`);
      
      if (!response.data || !response.data.status) {
        console.error('Failed to fetch blogs:', response.data);
        break;
      }
      
      // Handle paginated response structure
      const pageData = response.data.data;
      if (pageData && pageData.data && Array.isArray(pageData.data)) {
        allBlogs = allBlogs.concat(pageData.data);
        lastPage = pageData.last_page || 1;
        console.log(`Fetched page ${currentPage} of ${lastPage} (${pageData.data.length} posts)`);
      } else {
        console.warn('Unexpected response structure on page', currentPage);
        break;
      }
      
      currentPage++;
    } while (currentPage <= lastPage);
    
    console.log(`\nTotal blog posts fetched: ${allBlogs.length}`);
    
    if (allBlogs.length === 0) {
      console.warn('Warning: No blog posts found. Check API response structure.');
    }
    
    // Generate blog routes from slugs
    const blogRoutes = allBlogs
      .filter(blog => blog && blog.slug) // Filter out invalid entries
      .map(blog => `/blog/${blog.slug}`);

    const teamRoutes = await fetchTeamRoutes(apiBaseUrl);
    
    // Load static routes extracted from App.js so prerender coverage stays in sync.
    const staticRoutesPath = path.join(__dirname, 'static-routes.json');
    const staticRoutes = fs.existsSync(staticRoutesPath)
      ? JSON.parse(fs.readFileSync(staticRoutesPath, 'utf8'))
          .map((route) => (route && typeof route.path === 'string' ? route.path : null))
          .filter(Boolean)
      : [
          '/',
          '/blog',
          '/contact-us',
          '/team',
          '/pricing',
          '/faqs',
          '/privacy-policy',
        ];
    
    // Combine static and dynamic routes
    const allRoutes = [...new Set([...staticRoutes, ...blogRoutes, ...teamRoutes])];
    
    // Write routes to a JSON file that react-snap can use
    fs.writeFileSync(
      'public/prerender-routes.json', 
      JSON.stringify(allRoutes, null, 2)
    );
    
    console.log(`✓ Successfully wrote ${allRoutes.length} routes to public/prerender-routes.json`);
    console.log(`  - ${staticRoutes.length} static routes`);
    console.log(`  - ${blogRoutes.length} dynamic blog routes`);
    
    // Also write a sitemap.txt for react-snap
    fs.writeFileSync(
      'public/sitemap.txt',
      allRoutes.join('\n')
    );
    
    console.log(`✓ Successfully wrote sitemap.txt for react-snap`);
    
  } catch (error) {
    console.error('Error generating routes:', error.message);
    if (error.response) {
      console.error('API Response:', error.response.data);
    }
    process.exit(1);
  }
}

main();
