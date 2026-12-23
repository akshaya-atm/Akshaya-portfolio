document.addEventListener('DOMContentLoaded', () => {
    const base = 'https://github.com/akshaya-atm/';
    function repository(name, folder = '', readmeFolder = folder) {
        const root = base + name;
        return [
            ['GitHub', folder ? root + '/tree/main/' + folder : root],
            ['README', root + '/blob/main/' + (readmeFolder ? readmeFolder + '/' : '') + 'README.md']
        ];
    }

    const projects = [
        {
            name: 'Employee Leave Management System (ELMS)',
            categories: ['featured', 'ai', 'java'], image: 'elms.png',
            description: 'Employees request leave and ask policy questions through chat. The assistant and external MCP clients share nine tools. PostgreSQL row locks protect balances when requests arrive together.',
            tech: ['Java 25', 'Spring Boot', 'Spring AI', 'MCP', 'PostgreSQL', 'pgvector'],
            links: repository('ELMS')
        },
        {
            name: 'AI Outlast',
            categories: ['featured', 'ai', 'java'], image: 'outlast_ai.jpg',
            description: 'AI contestants negotiate alliances and vote using private memories and trust scores. A Java worker coordinates turns and handles model rate limits and invalid responses.',
            tech: ['Java 17', 'Spring Boot', 'OpenAI Java SDK', 'Gemini', 'Groq', 'Ollama'],
            links: repository('AI-Outlast')
        },
        {
            name: 'Iniyan & Vayu',
            categories: ['featured', 'ai', 'shorts'],
            description: 'I directed AI coding agents to build a workflow that turns Tamil scripts, artwork and recordings into animated science videos. I reviewed previews and turned recurring issues into instructions for later episodes.',
            tech: ['AI coding agents', 'HTML', 'JavaScript', 'Audio alignment'],
            links: [
                ['How Do Mosquitoes Find You in the Dark?', 'https://www.youtube.com/shorts/VPRd6bK727U'],
                ['How Heavy Is a Cloud?', 'https://www.youtube.com/shorts/2RUS5jTEgBs'],
                ['README', base + 'Akshaya-portfolio/blob/main/README.md#iniyan--vayu']
            ]
        },
        {
            name: 'Lift Management System',
            categories: ['featured', 'java'], image: 'lift_management_diagram.svg',
            description: 'Each elevator runs on its own thread. Separate queues for upward and downward requests let the dispatcher serve stops in order while coordinating passenger boarding.',
            tech: ['Java', 'Multithreading', 'SCAN scheduling', 'PriorityBlockingQueue'],
            links: repository('Lift-Management-System')
        },
        {
            name: 'ShopSphere',
            categories: ['ai', 'web'], image: 'shopsphere.png',
            description: 'An online store built with Jakarta Servlets and JDBC. The shopping assistant can call different tools depending on whether a visitor is signed in.',
            tech: ['Java', 'PostgreSQL', 'LangChain4j', 'JWT', 'JavaScript'],
            links: repository('ShopSphere')
        },
        {
            name: 'MindClash Debater',
            categories: ['ai'], image: 'mindclash.png',
            description: 'Human and AI speakers debate in rounds. Three AI judges score both sides across six criteria. Server-sent events deliver each turn and the verdict to the browser.',
            tech: ['Java', 'Spring Boot', 'OpenAI Java SDK', 'SSE'],
            links: repository('AI-And-LLD-Systems', 'MindClash-Debater')
        },
        {
            name: 'Hyperloop Booking System',
            categories: ['java'], image: 'hyperloop_diagram.svg',
            description: 'A Java-based Hyperloop booking simulator combining Dijkstra’s shortest-path routing, priority-based passenger boarding, destination-based grouping and asynchronous pod fleet management.',
            tech: ['Java', 'Dijkstra', 'PriorityQueue', 'Threads'],
            links: repository('AI-And-LLD-Systems', 'HyperloopBookingSystem')
        },
        {
            name: 'Portfolio Website',
            categories: ['web'], image: 'portfolio.png',
            description: 'A responsive site with a filterable project catalog, links to implementation details and a mobile navigation menu.',
            tech: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
            links: [['GitHub', base + 'Akshaya-portfolio'], ['README', base + 'Akshaya-portfolio/blob/main/README.md']]
        }
    ];

    const titles = {featured: 'Featured Projects', all: 'All Projects', ai: 'AI Applications',
        java: 'Backend Applications', web: 'Web Applications', shorts: 'AI Video Production Harness'};
    const tabs = [...document.querySelectorAll('.project_tab_btn')];
    const grid = document.getElementById('featured-projects-grid');
    const title = document.getElementById('selected-category-title');
    const matching = key => projects.filter(p => key === 'all' || p.categories.includes(key));

    function card(project) {
        const {name, image, description, tech, links} = project;
        const cover = image
            ? '<img class="project_card_img" src="assets/' + image + '" loading="lazy" alt="">'
            : '<span class="channel_cover" lang="ta">இனியன் &amp; வாயு</span>';
        const media = '<div class="project_card_media"><a class="snapshot_media_link" href="' +
            links[0][1] + '" target="_blank" rel="noopener" aria-label="' + name + ' on ' +
            (image ? 'GitHub' : 'YouTube') + '">' + cover + '</a></div>';
        const actions = links.map(([label, url]) =>
            '<a class="project_action_link ' + (label === 'GitHub' ? 'github_link' :
            label === 'README' ? 'readme_link' : 'demo_link') + '" href="' + url +
            '" target="_blank" rel="noopener">' + label + '</a>').join('');
        return '<article class="project_card featured_card">' + media +
            '<div class="project_card_content"><h4 class="project_card_title">' + name +
            '</h4><p class="project_card_desc">' + description +
            '</p><div class="project_card_tags">' +
            tech.map(t => '<span class="project_tag">' + t + '</span>').join('') +
            '</div><div class="project_card_actions">' + actions + '</div></div></article>';
    }

    function select(key) {
        if (!Object.hasOwn(titles, key)) return;
        title.textContent = titles[key];
        grid.innerHTML = matching(key).map(card).join('');
        tabs.forEach(tab => {
            const active = tab.dataset.category === key;
            tab.classList.toggle('active', active);
            tab.setAttribute('aria-pressed', String(active));
        });
    }
    tabs.forEach(tab => {
        const key = tab.dataset.category;
        tab.textContent += ' (' + matching(key).length + ')';
        tab.addEventListener('click', () => select(key));
    });
    window.triggerProjectFilter = select;
    function showLinkedCategory() {
        const key = new URLSearchParams(location.search).get('category');
        select(Object.hasOwn(titles, key) ? key : 'featured');
    }
    showLinkedCategory();
});
