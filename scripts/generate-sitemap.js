// scripts/generate-sitemap.js
const fs = require('fs');
const axios = require('axios');
const path = require('path');
require('dotenv').config();

const BASE_URL = 'https://perpetua.ie';
const CORPORATE_BASE_URL = 'https://corporate.perpetua.ie';
const CORPORATE_ALLOWED_PATHS = new Set([
  '/',
  '/corporate-fitness-classes',
  '/corporate-gym-memberships',
  '/corporate-wellness-app',
  '/corporate-wellness-events',
  '/corporate-gym-management',
]);

// Import route extraction functionality
const { generateRoutesFile } = require('./extract-routes');

// Generate routes from App.js automatically
let staticRoutes = [];
try {
  staticRoutes = generateRoutesFile();
  console.log(`✓ Auto-extracted ${staticRoutes.length} routes from App.js\n`);
} catch (error) {
  console.error('Failed to extract routes from App.js:', error.message);
  console.log('Falling back to static routes file if available...\n');
  
  // Fallback to static-routes.json if it exists
  const staticRoutesPath = path.join(__dirname, 'static-routes.json');
  if (fs.existsSync(staticRoutesPath)) {
    staticRoutes = JSON.parse(fs.readFileSync(staticRoutesPath, 'utf8'));
  } else {
    console.error('No routes available. Exiting.');
    process.exit(1);
  }
}

async function fetchAllBlogs() {
  try {
    const apiBaseUrl = process.env.REACT_APP_ADMIN_API_BASE_URL || 'https://admin.perpetua.ie/api';
    console.log('Fetching blog posts from:', apiBaseUrl);
    
    let allBlogs = [];
    let currentPage = 1;
    let lastPage = 1;
    
    do {
      console.log(`Fetching page ${currentPage}...`);
      const response = await axios.get(`${apiBaseUrl}/blogs/all?page=${currentPage}`);
      
      if (!response.data || !response.data.status) {
        console.error('Failed to fetch blogs:', response.data);
        break;
      }
      
      const pageData = response.data.data;
      if (pageData && pageData.data && Array.isArray(pageData.data)) {
        allBlogs = allBlogs.concat(pageData.data);
        lastPage = pageData.last_page || 1;
        console.log(`✓ Fetched page ${currentPage} of ${lastPage} (${pageData.data.length} posts)`);
      } else {
        console.warn('Unexpected response structure on page', currentPage);
        break;
      }
      
      currentPage++;
    } while (currentPage <= lastPage);
    
    console.log(`\n✓ Total blog posts fetched: ${allBlogs.length}`);
    return allBlogs;
  } catch (error) {
    console.error('Error fetching blogs:', error.message);
    return [];
  }
}

async function fetchAllCategories() {
  try {
    const apiBaseUrl = process.env.REACT_APP_ADMIN_API_BASE_URL || 'https://admin.perpetua.ie/api';
    console.log('Fetching blog categories from:', apiBaseUrl);
    
    const response = await axios.get(`${apiBaseUrl}/blogs/categories`);
    
    if (response.data && response.data.categories && Array.isArray(response.data.categories)) {
      console.log(`✓ Total categories fetched: ${response.data.categories.length}`);
      return response.data.categories;
    }
    
    return [];
  } catch (error) {
    console.error('Error fetching categories:', error.message);
    return [];
  }
}

function generateSitemapXML(baseUrl, staticRoutes, blogPosts, categories) {
  const now = new Date().toISOString();
  
  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`;

  // Add static routes
  staticRoutes.forEach(route => {
    xml += `  <url>
    <loc>${baseUrl}${route.path}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>
`;
  });

  // Add blog posts
  blogPosts.forEach(blog => {
    if (blog.slug) {
      const lastmod = blog.updated_at || blog.created_at || now;
      xml += `  <url>
    <loc>${baseUrl}/blog/${blog.slug}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
`;
    }
  });

  // Add category pages
  categories.forEach(category => {
    if (category.slug) {
      xml += `  <url>
    <loc>${baseUrl}/blog/category/${category.slug}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
`;
    }
  });

  xml += `</urlset>`;
  
  return xml;
}

function filterCorporateRoutes(staticRoutes) {
  return staticRoutes.filter(route => CORPORATE_ALLOWED_PATHS.has(route.path));
}

async function main() {
  console.log('=== Generating Sitemap ===\n');
  
  // Fetch dynamic content
  const [blogPosts, categories] = await Promise.all([
    fetchAllBlogs(),
    fetchAllCategories()
  ]);

  const corporateRoutes = filterCorporateRoutes(staticRoutes);
  
  // Generate sitemap XML
  const sitemapXML = generateSitemapXML(BASE_URL, staticRoutes, blogPosts, categories);
  const corporateSitemapXML = generateSitemapXML(CORPORATE_BASE_URL, corporateRoutes, [], []);
  
  // Write to public directory
  const publicPath = path.join(__dirname, '..', 'public', 'sitemap-main.xml');
  fs.writeFileSync(publicPath, sitemapXML, 'utf8');

  const corporatePublicPath = path.join(__dirname, '..', 'public', 'sitemap-corporate.xml');
  fs.writeFileSync(corporatePublicPath, corporateSitemapXML, 'utf8');

  console.log(`\n✅ Sitemap generated successfully!`);
  console.log(`   Location: ${publicPath}`);
  console.log(`   Total URLs: ${staticRoutes.length + blogPosts.length + categories.length}`);
  console.log(`   - Static pages: ${staticRoutes.length}`);
  console.log(`   - Blog posts: ${blogPosts.length}`);
  console.log(`   - Categories: ${categories.length}`);
  console.log(`\n✅ Corporate sitemap generated successfully!`);
  console.log(`   Location: ${corporatePublicPath}`);
  console.log(`   Total URLs: ${corporateRoutes.length}`);
}

main().catch(error => {
  console.error('Failed to generate sitemap:', error);
  process.exit(1);
});
