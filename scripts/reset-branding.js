#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const rootDir = process.cwd();
const projectTitle = process.env.PROJECT_TITLE || 'My REST API Project';
const repoUrl = process.env.REPO_URL || 'https://github.com/your-username/your-repo.git';
const authorName = process.env.AUTHOR_NAME || 'Your Name';
const authorEmail = process.env.AUTHOR_EMAIL || 'your.email@example.com';
const packageName = process.env.PACKAGE_NAME || 'my-node-express-api';

function replaceText(filePath, replacements) {
  const fullPath = path.join(rootDir, filePath);
  if (!fs.existsSync(fullPath)) {
    return false;
  }

  let content = fs.readFileSync(fullPath, 'utf8');
  let changed = false;

  replacements.forEach(({ find, replace }) => {
    if (content.includes(find)) {
      content = content.split(find).join(replace);
      changed = true;
    }
  });

  if (changed) {
    fs.writeFileSync(fullPath, content);
  }

  return changed;
}

const fileReplacements = [
  {
    file: 'package.json',
    replacements: [
      { find: '"name": "create-nodejs-express-app"', replace: `"name": "${packageName}"` },
      {
        find: '"description": "Create a Node.js app for building production-ready RESTful APIs using Express, by running one command"',
        replace: '"description": "A production-ready Node.js REST API project."',
      },
      {
        find: '"repository": "https://github.com/hagopj13/node-express-boilerplate.git"',
        replace: `"repository": "${repoUrl}"`,
      },
      {
        find: '"author": "Hagop Jamkojian <hagopj13@gmail.com>"',
        replace: `"author": "${authorName} <${authorEmail}>"`,
      },
    ],
  },
  {
    file: 'README.md',
    replacements: [
      { find: '# RESTful API Node Server Boilerplate', replace: `# ${projectTitle}` },
      {
        find: 'A boilerplate/starter project for quickly building RESTful APIs using Node.js, Express, and Mongoose.',
        replace: 'A production-ready REST API project built with Node.js, Express, and Mongoose.',
      },
      {
        find: 'https://travis-ci.org/hagopj13/node-express-boilerplate.svg?branch=master',
        replace: 'https://img.shields.io/badge/Build-Coming%20Soon-yellow',
      },
      {
        find: 'https://travis-ci.org/hagopj13/node-express-boilerplate',
        replace: 'https://example.com',
      },
      {
        find: 'https://coveralls.io/repos/github/hagopj13/node-express-boilerplate/badge.svg?branch=master',
        replace: 'https://img.shields.io/badge/Coverage-Coming%20Soon-blue',
      },
      {
        find: 'https://coveralls.io/github/hagopj13/node-express-boilerplate?branch=master',
        replace: 'https://example.com',
      },
      {
        find: 'git clone --depth 1 https://github.com/hagopj13/node-express-boilerplate.git',
        replace: `git clone ${repoUrl}`,
      },
      { find: 'cd node-express-boilerplate', replace: 'cd your-repo' },
    ],
  },
  {
    file: 'LICENSE',
    replacements: [
      { find: 'Copyright (c) 2019 Hagop Jamkojian', replace: `Copyright (c) 2026 ${authorName}` },
    ],
  },
  {
    file: 'src/docs/swaggerDef.js',
    replacements: [
      {
        find: "title: 'node-express-boilerplate API documentation'",
        replace: "title: 'My REST API documentation'",
      },
      {
        find: "url: 'https://github.com/hagopj13/node-express-boilerplate/blob/master/LICENSE'",
        replace: `url: '${repoUrl.replace(/\.git$/, '')}/blob/master/LICENSE'`,
      },
    ],
  },
  {
    file: 'bin/createNodejsApp.js',
    replacements: [
      {
        find: "const repo = 'https://github.com/hagopj13/node-express-boilerplate.git';",
        replace: `const repo = '${repoUrl}';`,
      },
    ],
  },
];

const updatedFiles = [];
fileReplacements.forEach(({ file, replacements }) => {
  const changed = replaceText(file, replacements);
  if (changed) {
    updatedFiles.push(file);
  }
});

if (updatedFiles.length > 0) {
  console.log('Branding cleanup complete. Updated files:');
  updatedFiles.forEach((file) => console.log(`- ${file}`));
} else {
  console.log('No branding placeholders were found to update.');
}
