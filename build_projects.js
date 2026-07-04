const fs = require('fs');
const path = require('path');

const mdContent = fs.readFileSync('d:/website devoplement-agency-official/client rainis/claude plan/projects-data.md', 'utf-8');
const lines = mdContent.split('\n');

let html = '';
const regions = [];
let currentRegionObj = null;

for (const line of lines) {
  const tLine = line.trim();
  if (tLine.startsWith('## ')) {
    currentRegionObj = { name: tLine.replace('## ', ''), projects: [] };
    regions.push(currentRegionObj);
  } else if (tLine.startsWith('- ')) {
    if (currentRegionObj) {
      currentRegionObj.projects.push(tLine.replace('- ', ''));
    }
  }
}

// Region Image Mappings
const regionImages = {
  'Middle East': ['oil refinery aerial photography', 'petrochemical plant aerial view'],
  'Russia': ['LNG plant industrial photography', 'power plant cooling towers photo', 'industrial plant night photography'],
  'Kazakhstan': ['offshore platform construction'],
  'Azerbaijan': ['wind turbine farm aerial photography', 'offshore oil platform photography'],
  'Bangladesh': ['pipeline construction site photo', 'industrial pipes blue hour photography'],
  'India': ['shipyard industrial photography', 'cargo vessel construction', 'marine engineering photography']
};

html += `<div class="projects-regions-container" id="projects-container">\n`;

// Region selector HTML
html += `  <div class="region-selector-container horizontal-strip-container">\n`;
html += `    <div class="horizontal-strip region-tabs">\n`;
regions.forEach((r, i) => {
  html += `      <button class="region-tab h3 ${i===0 ? 'is-active' : ''}" data-target="region-${i}">${r.name}</button>\n`;
});
html += `    </div>\n  </div>\n\n`;
html += `  <div class="projects-grids-wrapper">\n`;

const colors = ['primary', 'accent', 'alert'];

regions.forEach((r, rIdx) => {
  const total = r.projects.length;
  const totalStr = total < 10 ? '0'+total : total;
  const accentColor = colors[rIdx % colors.length];
  
  html += `    <div class="region-group ${rIdx===0 ? 'is-active' : ''}" id="region-${rIdx}">\n`;
  html += `      <div class="cards-deck">\n`;
  
  r.projects.forEach((pStr, pIdx) => {
    const parts = pStr.split(' — ');
    let location = '';
    let title = pStr;
    if (parts.length > 1) {
      location = parts.pop();
      title = parts.join(' — ');
    }
    
    const idx = pIdx + 1;
    const idxStr = (idx < 10 ? '0'+idx : idx) + '/' + totalStr;
    
    html += `        <div class="pf-card accent-${accentColor}">\n`;
    html += `          <div class="pf-card-inner" data-tilt>\n`;
    
    // Featured Card Image Handling
    if (pIdx === 0 && regionImages[r.name]) {
      const images = regionImages[r.name];
      html += `            <div class="pf-card-media">\n`;
      html += `              <div class="pf-card-image-wrapper">\n`;
      
      images.forEach((imgBasename, imgIdx) => {
        const cls = imgIdx === 0 ? 'pf-card-image active-img' : 'pf-card-image carousel-img hidden-img';
        html += `                <picture class="${cls}">\n`;
        html += `                  <source type="image/webp" srcset="images/optimized/${imgBasename}-400w.webp 400w, images/optimized/${imgBasename}-800w.webp 800w, images/optimized/${imgBasename}-1200w.webp 1200w" sizes="(max-width: 768px) 85vw, 66vw">\n`;
        html += `                  html += `                  <img src="images/optimized/${imgBasename}.webp" alt="${title}" loading="lazy">\n`;
        html += `                </picture>\n`;
      });
      
      html += `                <div class="pf-card-duotone-overlay"></div>\n`;
      html += `              </div>\n`;
      html += `            </div>\n`;
    }
    
    html += `            <div class="pf-card-content">\n`;
    html += `              <div class="pf-card-index kicker-label">${idxStr}</div>\n`;
    html += `              <h4 class="h3 truncate" title="${title}">${title}</h4>\n`;
    if (location) {
      html += `              <p class="body pf-location">${location}</p>\n`;
    }
    html += `            </div>\n`;
    html += `          </div>\n`; // End inner
    html += `        </div>\n`; // End card
  });
  
  html += `      </div>\n    </div>\n`;
});
html += `  </div>\n</div>`;

const indexHtmlPath = 'd:/website devoplement-agency-official/client rainis/claude plan/index.html';
let indexContent = fs.readFileSync(indexHtmlPath, 'utf-8');

const startMarker = '<div class="projects-regions-container"';
const startIndex = indexContent.indexOf(startMarker);
if (startIndex !== -1) {
  const sectionStart = indexContent.lastIndexOf('<section id="projects"', startIndex);
  const sectionEnd = indexContent.indexOf('</section>', sectionStart);
  
  const sectionContent = indexContent.substring(sectionStart, sectionEnd);
  const newSectionContent = sectionContent.replace(/<div class="projects-regions-container"[\s\S]*$/, html + '\n      ');
  
  indexContent = indexContent.substring(0, sectionStart) + newSectionContent + indexContent.substring(sectionEnd);
  
  fs.writeFileSync(indexHtmlPath, indexContent);
  console.log('HTML updated successfully!');
}

