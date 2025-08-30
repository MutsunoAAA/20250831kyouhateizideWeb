// Google Sheets API configuration
const SHEET_ID = '12Ds4QH2wQjtyJX_j3QXjlKK2-BDtdMQSWtXq6A1VNvE';
const API_KEY = 'YOUR_API_KEY_HERE'; // Replace with actual API key

// Navigation toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Load data from Google Sheets
    loadNewsData();
    loadAppsData();

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Load news data from Google Sheets
async function loadNewsData() {
    const newsGrid = document.getElementById('newsGrid');
    
    try {
        // For demonstration, using sample data. Replace with actual Google Sheets API call
        const sampleNews = [
            {
                date: '2025-08-30',
                title: '働き方改革の新しい取り組み事例',
                description: '全国の学校で実践されている働き方改革の成功事例をご紹介。定時退勤を実現した学校の具体的な取り組みとは？',
                link: '#'
            },
            {
                date: '2025-08-29',
                title: 'デジタル化で業務効率アップ',
                description: 'ICTツールを活用した業務効率化の実例。教職員の負担軽減につながったデジタル化の取り組みを詳しく解説。',
                link: '#'
            },
            {
                date: '2025-08-28',
                title: '教職員のワークライフバランス向上',
                description: '最新の調査結果から見る教職員のワークライフバランス改善状況。前向きな変化が見られる地域の取り組み。',
                link: '#'
            }
        ];

        displayNews(sampleNews);
        
        // Uncomment below for actual Google Sheets integration
        /*
        const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/News!A:D?key=${API_KEY}`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.values && data.values.length > 1) {
            const newsData = data.values.slice(1).map(row => ({
                date: row[0] || '',
                title: row[1] || '',
                description: row[2] || '',
                link: row[3] || '#'
            }));
            displayNews(newsData);
        } else {
            throw new Error('No data found');
        }
        */
        
    } catch (error) {
        console.error('Error loading news data:', error);
        newsGrid.innerHTML = '<div class="loading">ニュースの読み込みに失敗しました。しばらくしてから再度お試しください。</div>';
    }
}

// Load apps data from Google Sheets
async function loadAppsData() {
    const appsGrid = document.getElementById('appsGrid');
    
    try {
        // For demonstration, using sample data. Replace with actual Google Sheets API call
        const sampleApps = [
            {
                name: '成績管理システム',
                description: '生徒の成績を効率的に管理できるWebアプリケーション。自動計算機能で時間短縮を実現。',
                link: '#',
                icon: '📊'
            },
            {
                name: '出席管理ツール',
                description: 'QRコードを使った出席管理で、点呼の時間を大幅短縮。リアルタイムで出席状況を確認可能。',
                link: '#',
                icon: '✅'
            },
            {
                name: '授業準備支援',
                description: '授業計画の作成から教材の管理まで、授業準備を効率化するオールインワンツール。',
                link: '#',
                icon: '📚'
            },
            {
                name: '保護者連絡システム',
                description: '保護者との連絡を一元管理。メール配信や個別連絡も簡単に行えます。',
                link: '#',
                icon: '📧'
            }
        ];

        displayApps(sampleApps);
        
        // Uncomment below for actual Google Sheets integration
        /*
        const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/Apps!A:D?key=${API_KEY}`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.values && data.values.length > 1) {
            const appsData = data.values.slice(1).map(row => ({
                name: row[0] || '',
                description: row[1] || '',
                link: row[2] || '#',
                icon: row[3] || '🔧'
            }));
            displayApps(appsData);
        } else {
            throw new Error('No data found');
        }
        */
        
    } catch (error) {
        console.error('Error loading apps data:', error);
        appsGrid.innerHTML = '<div class="loading">アプリ情報の読み込みに失敗しました。しばらくしてから再度お試しください。</div>';
    }
}

// Display news data
function displayNews(newsData) {
    const newsGrid = document.getElementById('newsGrid');
    
    if (!newsData || newsData.length === 0) {
        newsGrid.innerHTML = '<div class="loading">表示するニュースがありません。</div>';
        return;
    }
    
    const newsHTML = newsData.map(news => `
        <article class="news-card">
            <div class="news-card-header">
                <div class="news-date">${formatDate(news.date)}</div>
                <h3 class="news-title">${escapeHtml(news.title)}</h3>
            </div>
            <div class="news-card-content">
                <p class="news-description">${escapeHtml(news.description)}</p>
                ${news.link && news.link !== '#' ? `<a href="${news.link}" class="news-link" target="_blank" rel="noopener noreferrer">詳細を見る →</a>` : ''}
            </div>
        </article>
    `).join('');
    
    newsGrid.innerHTML = newsHTML;
}

// Display apps data
function displayApps(appsData) {
    const appsGrid = document.getElementById('appsGrid');
    
    if (!appsData || appsData.length === 0) {
        appsGrid.innerHTML = '<div class="loading">表示するアプリがありません。</div>';
        return;
    }
    
    const appsHTML = appsData.map(app => `
        <div class="app-card">
            <div class="app-icon">${app.icon}</div>
            <h3 class="app-title">${escapeHtml(app.name)}</h3>
            <p class="app-description">${escapeHtml(app.description)}</p>
            ${app.link && app.link !== '#' ? `<a href="${app.link}" class="app-link" target="_blank" rel="noopener noreferrer">アプリを使う</a>` : '<span class="app-link" style="background: #ccc; cursor: not-allowed;">準備中</span>'}
        </div>
    `).join('');
    
    appsGrid.innerHTML = appsHTML;
}

// Utility functions
function formatDate(dateString) {
    if (!dateString) return '';
    
    try {
        const date = new Date(dateString);
        return date.toLocaleDateString('ja-JP', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    } catch (error) {
        return dateString;
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Performance optimization: Lazy loading for images
function addLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for browsers without IntersectionObserver support
        images.forEach(img => {
            img.src = img.dataset.src;
            img.classList.remove('lazy');
        });
    }
}

// Analytics and tracking (optional)
function trackPageView() {
    // Add Google Analytics or other tracking code here
    // Example: gtag('event', 'page_view', { page_title: document.title });
}

// Error handling for uncaught exceptions
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
    // You could send this to a logging service
});

// Handle network connectivity
window.addEventListener('online', function() {
    console.log('Connection restored');
    // Retry loading data if needed
});

window.addEventListener('offline', function() {
    console.log('Connection lost');
    // Show offline message or cache data
});

// Service Worker registration for PWA functionality (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('SW registered: ', registration);
            })
            .catch(function(registrationError) {
                console.log('SW registration failed: ', registrationError);
            });
    });
}