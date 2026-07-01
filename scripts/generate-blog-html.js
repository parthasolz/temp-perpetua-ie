const axios = require('axios');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const API_BASE_URL = process.env.REACT_APP_ADMIN_API_BASE_URL || 'https://admin.perpetua.ie';
const BUILD_DIR = path.join(__dirname, '..', 'build');

// Read the main index.html template
const indexPath = path.join(BUILD_DIR, 'index.html');
let htmlTemplate = fs.readFileSync(indexPath, 'utf-8');

async function fetchAllBlogs() {
  let allBlogs = [];
  let currentPage = 1;
  let lastPage = 1;

  try {
    do {
      console.log(`Fetching page ${currentPage}...`);
      const response = await axios.get(`${API_BASE_URL}/blogs/all?page=${currentPage}`);

      const blogs = response.data.data.data;
      allBlogs = allBlogs.concat(blogs);

      lastPage = response.data.data.last_page;
      currentPage++;
    } while (currentPage <= lastPage);

    console.log(`✓ Fetched ${allBlogs.length} total blog posts`);
    return allBlogs;
  } catch (error) {
    console.error('Error fetching blogs:', error.message);
    console.error('API URL:', `${API_BASE_URL}/blogs/all?page=1`);
    return [];
  }
}

const stripHtml = (html) => {
  if (!html) return '';
  // Remove HTML tags using regex (Node.js compatible)
  return html
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .replace(/&nbsp;/g, ' ') // Replace &nbsp; with space
    .replace(/&amp;/g, '&') // Replace &amp; with &
    .replace(/&lt;/g, '<') // Replace &lt; with <
    .replace(/&gt;/g, '>') // Replace &gt; with >
    .replace(/&quot;/g, '"') // Replace &quot; with "
    .replace(/&#39;/g, "'") // Replace &#39; with '
    .replace(/\s+/g, ' ') // Replace multiple spaces with single space
    .trim();
};

const escapeHtml = (text) => {
  if (!text) return '';
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

function generateBlogHTML(blog) {
  let html = htmlTemplate;

  // Create fallback values with explicit blank/null checks
  const title = (blog.title && blog.title.trim()) || (blog.meta_title && blog.meta_title.trim()) || 'Perpetua Fitness';
  const ogTitle = (blog.meta_title && blog.meta_title.trim()) || (blog.title && blog.title.trim()) || 'Perpetua Fitness';
  
  // For description, try meta_description, then strip HTML from body and take first 160 chars
  let description = (blog.meta_description && blog.meta_description.trim()) || 
                    (blog.body ? stripHtml(blog.body).substring(0, 160) : '');
  
  // If still no description, create one from the title
  if (!description && title && title !== 'Perpetua Fitness') {
    description = `${title} - Listen to insights, tips, and expert advice from Perpetua Fitness Dublin`;
  } else if (!description) {
    description = 'Discover fitness insights, workout tips, and wellness advice from Perpetua Fitness Dublin';
  }
  
  const imageUrl = (blog.image_path && blog.image_path.trim()) || 'https://perpetuaie.b-cdn.net/images/perpetua_og.jpg';
  const blogUrl = `https://perpetua.ie/blog/${blog.slug}`;

  // Escape values for safe HTML insertion
  const escapedTitle = escapeHtml(title);
  const escapedOgTitle = escapeHtml(ogTitle);
  const escapedDescription = escapeHtml(description);

  // Replace title
  html = html.replace(
    /<title>.*?<\/title>/,
    `<title>${escapedTitle}</title>`
  );

  // Replace meta description
  html = html.replace(
    /<meta name="description" content=".*?">/,
    `<meta name="description" content="${escapedDescription}">`
  );

  // Replace OG title (uses meta_title directly)
  html = html.replace(
    /<meta property="og:title" content=".*?">/,
    `<meta property="og:title" content="${escapedOgTitle}">`
  );

  // Replace OG description
  html = html.replace(
    /<meta property="og:description" content=".*?">/,
    `<meta property="og:description" content="${escapedDescription}">`
  );

  // Replace OG URL
  html = html.replace(
    /<meta property="og:url" content=".*?">/,
    `<meta property="og:url" content="${blogUrl}">`
  );

  // Replace OG image
  html = html.replace(
    /<meta property="og:image".*?content=".*?">/,
    `<meta property="og:image" content="${imageUrl}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${escapedTitle}">`
  );

  return html;
}

async function generateBlogPages() {
  console.log('Starting blog HTML generation...');

  const blogs = await fetchAllBlogs();

  if (blogs.length === 0) {
    console.error('❌ No blogs found to generate');
    return;
  }

  let successCount = 0;
  let errorCount = 0;

  for (const blog of blogs) {
    try {
      const blogDir = path.join(BUILD_DIR, 'blog', blog.slug);
      
      // Create directory if it doesn't exist
      if (!fs.existsSync(blogDir)) {
        fs.mkdirSync(blogDir, { recursive: true });
      }

      // Generate HTML with correct meta tags
      const blogHTML = generateBlogHTML(blog);

      // Write index.html in the blog directory
      fs.writeFileSync(path.join(blogDir, 'index.html'), blogHTML);

      successCount++;
      console.log(`✓ Generated: /blog/${blog.slug}`);
    } catch (error) {
      errorCount++;
      console.error(`✗ Failed to generate /blog/${blog.slug}:`, error.message);
    }
  }

  console.log(`\n✅ Blog HTML generation complete!`);
  console.log(`   Success: ${successCount}`);
  console.log(`   Failed: ${errorCount}`);
}

generateBlogPages().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
