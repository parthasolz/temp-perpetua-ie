// scripts/extract-routes.js
const fs = require('fs');
const path = require('path');

function extractRoutesFromApp() {
    const appJsPath = path.join(__dirname, '..', 'src', 'App.js');
    const appJsContent = fs.readFileSync(appJsPath, 'utf8');

    const routes = [];

    // Remove commented code (single-line and multi-line comments)
    const contentWithoutComments = appJsContent
        .replace(/\/\*[\s\S]*?\*\//g, '') // Remove multi-line comments
        .replace(/\/\/.*$/gm, ''); // Remove single-line comments

    // Regex to match <Route path="..." element={...} />
    // Handles both single line and multiline routes
    const routeRegex = /<Route\s+path=["']([^"']+)["']/g;

    let match;
    while ((match = routeRegex.exec(contentWithoutComments)) !== null) {
        const routePath = match[1];

        // Skip dynamic routes with parameters
        if (routePath.includes(':')) {
            continue;
        }

        // Skip wildcard routes
        if (routePath === '*') {
            continue;
        }

        // Add the route if it's not already in the list
        if (!routes.includes(routePath)) {
            routes.push(routePath);
        }
    }

    return routes.sort();
}

function assignRoutePriorities(routes) {
    const priorityRules = [
        // Highest priority
        { pattern: /^\/$/, priority: '1.0', changefreq: 'daily' },
        { pattern: /^\/timetable$/, priority: '1.0', changefreq: 'daily' },
        { pattern: /^\/pricing/, priority: '1.0', changefreq: 'weekly' },
        { pattern: /^\/join-today$/, priority: '1.0', changefreq: 'weekly' },
        { pattern: /^\/blog$/, priority: '0.9', changefreq: 'daily' },

        // Main service pages
        { pattern: /^\/(crossfit|hyrox|personal-training|luxury-gym|fitness-classes)/, priority: '1.0', changefreq: 'weekly' },

        // Studio classes
        { pattern: /^\/(tread-and-shred|spin-class|spin-studio|boxing-class|hybrid-training|hiit-classes)/, priority: '0.9', changefreq: 'weekly' },
        { pattern: /^\/(boxing-academy|online-gym|nutrition-coaching|pregnancy-exercise)/, priority: '0.9', changefreq: 'weekly' },

        // Location pages
        { pattern: /^\/(windmill-lane|lennox-street|our-studios)/, priority: '0.9', changefreq: 'monthly' },

        // First timers and beginners
        { pattern: /\/(first-timers|beginners|drop-in)/, priority: '0.9', changefreq: 'monthly' },

        // Info pages
        { pattern: /^\/(contact-us|facilities|story|faqs|testimonials)/, priority: '0.8', changefreq: 'monthly' },
        { pattern: /^\/blog\//, priority: '0.8', changefreq: 'daily' },

        // Career pages
        { pattern: /^\/(careers|work-for-perpetua|team)/, priority: '0.7', changefreq: 'monthly' },
        { pattern: /\/(coach|instructor|manager)/, priority: '0.6', changefreq: 'monthly' },

        // Corporate
        { pattern: /\/corporate/, priority: '0.7', changefreq: 'monthly' },

        // Sign up and membership
        { pattern: /\/(sign-up|membership|intro-offer)/, priority: '0.9', changefreq: 'monthly' },

        // Landing pages
        { pattern: /\/(unbroken|summer|easter|valentine|brat|christmas|black-friday|hyrox-training)/, priority: '0.7', changefreq: 'monthly' },

        // Legal pages
        { pattern: /^\/(terms-condition|privacy-policy|cancellation)/, priority: '0.5', changefreq: 'yearly' },
    ];

    return routes.map(route => {
        // Find the first matching rule
        const rule = priorityRules.find(r => r.pattern.test(route));

        if (rule) {
            return {
                path: route,
                priority: rule.priority,
                changefreq: rule.changefreq
            };
        }

        // Default for unmatched routes
        return {
            path: route,
            priority: '0.6',
            changefreq: 'monthly'
        };
    });
}

function generateRoutesFile() {
    console.log('Extracting routes from App.js...');

    const routes = extractRoutesFromApp();
    console.log(`✓ Found ${routes.length} routes`);

    const routesWithPriority = assignRoutePriorities(routes);

    // Write to a JSON file that generate-sitemap.js can import
    const outputPath = path.join(__dirname, 'static-routes.json');
    fs.writeFileSync(outputPath, JSON.stringify(routesWithPriority, null, 2), 'utf8');

    console.log(`✓ Routes saved to ${outputPath}`);

    return routesWithPriority;
}

// Run if called directly
if (require.main === module) {
    generateRoutesFile();
}

module.exports = { extractRoutesFromApp, assignRoutePriorities, generateRoutesFile };
