/**
 * Word Cloud Generator using D3.js
 */

/**
 * Create word cloud visualization
 */
function createWordCloud(words) {
    const container = document.getElementById('wordCloud');
    if (!container) return;
    
    // Clear existing content
    container.innerHTML = '';
    
    // Dimensions
    const width = container.clientWidth || 600;
    const height = container.clientHeight || 400;
    
    // Color scale
    const colors = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EF4444'];
    
    // Create SVG
    const svg = d3.select('#wordCloud')
        .append('svg')
        .attr('width', width)
        .attr('height', height)
        .append('g')
        .attr('transform', `translate(${width/2},${height/2})`);
    
    // Prepare word data
    const wordData = words.map(w => ({
        text: w.word,
        size: w.size
    }));
    
    // Create word cloud layout
    const layout = d3.layout.cloud()
        .size([width, height])
        .words(wordData)
        .padding(5)
        .rotate(() => (Math.random() > 0.5 ? 0 : 90))
        .fontSize(d => d.size * 0.8)
        .on('end', draw);
    
    layout.start();
    
    function draw(words) {
        svg.selectAll('text')
            .data(words)
            .enter()
            .append('text')
            .style('font-size', d => `${d.size}px`)
            .style('font-family', 'Inter, sans-serif')
            .style('font-weight', d => d.size > 60 ? '700' : '600')
            .style('fill', () => colors[Math.floor(Math.random() * colors.length)])
            .style('cursor', 'pointer')
            .attr('text-anchor', 'middle')
            .attr('transform', d => `translate(${d.x},${d.y})rotate(${d.rotate})`)
            .text(d => d.text)
            .on('click', function(event, d) {
                searchWord(d.text);
            })
            .on('mouseover', function(event, d) {
                d3.select(this)
                    .transition()
                    .duration(200)
                    .style('opacity', 0.7)
                    .attr('transform', d => {
                        const scale = 1.1;
                        return `translate(${d.x},${d.y})rotate(${d.rotate})scale(${scale})`;
                    });
            })
            .on('mouseout', function(event, d) {
                d3.select(this)
                    .transition()
                    .duration(200)
                    .style('opacity', 1)
                    .attr('transform', d => `translate(${d.x},${d.y})rotate(${d.rotate})scale(1)`);
            })
            .style('opacity', 0)
            .transition()
            .duration(1000)
            .style('opacity', 1);
    }
}

/**
 * Search for a word when clicked
 */
function searchWord(word) {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.value = word;
        searchInput.focus();
    }
    console.log('🔍 Searching for word:', word);
    showNotification(`Searching for: ${word}`, 'info');
}

/**
 * Fallback word cloud (simple HTML/CSS based)
 */
function createSimpleWordCloud(words) {
    const container = document.getElementById('wordCloud');
    if (!container) return;
    
    container.innerHTML = '';
    container.style.display = 'flex';
    container.style.flexWrap = 'wrap';
    container.style.justifyContent = 'center';
    container.style.alignItems = 'center';
    container.style.gap = '1rem';
    container.style.padding = '2rem';
    
    const colors = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EF4444'];
    
    words.forEach((word, index) => {
        const span = document.createElement('span');
        span.textContent = word.word;
        span.style.fontSize = `${word.size * 0.5}px`;
        span.style.fontWeight = word.size > 60 ? '700' : '600';
        span.style.color = colors[index % colors.length];
        span.style.cursor = 'pointer';
        span.style.transition = 'all 0.3s ease';
        span.style.display = 'inline-block';
        
        span.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.opacity = '0.7';
        });
        
        span.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.opacity = '1';
        });
        
        span.addEventListener('click', () => searchWord(word.word));
        
        container.appendChild(span);
    });
}

// Check if D3 cloud layout is available, otherwise use fallback
window.createWordCloud = window.d3 && window.d3.layout && window.d3.layout.cloud 
    ? createWordCloud 
    : createSimpleWordCloud;
