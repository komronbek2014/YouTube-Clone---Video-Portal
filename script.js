
        // Video ma'lumotlari (Mock data)
        const videoData = [
            {
                id: 1,
                title: "JavaScript To'liq Kurs 2024 - Noldan Professionalgacha",
                channel: "Frontend Guru",
                views: "1.2M",
                time: "2 oy oldin",
                duration: "10:45:12",
                thumbnail: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?auto=format&fit=crop&w=800&q=60",
                avatar: "https://i.pravatar.cc/150?u=1"
            },
            {
                id: 2,
                title: "O'zbekistondagi Eng Chiroyli Tog'lar - Sayohat Vlogi",
                channel: "Uzbek Explorer",
                views: "450K",
                time: "1 hafta oldin",
                duration: "15:20",
                thumbnail: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=60",
                avatar: "https://i.pravatar.cc/150?u=2"
            },
            {
                id: 3,
                title: "iPhone 15 Pro Max vs Samsung S24 Ultra - Qaysi biri yaxshi?",
                channel: "Tech Review Uz",
                views: "890K",
                time: "3 kun oldin",
                duration: "12:05",
                thumbnail: "https://images.unsplash.com/photo-1556656793-062ff98782ee?auto=format&fit=crop&w=800&q=60",
                avatar: "https://i.pravatar.cc/150?u=3"
            },
            {
                id: 4,
                title: "Dunyoning Eng Tezkor Mashinalari 2024",
                channel: "Auto News",
                views: "2.5M",
                time: "5 oy oldin",
                duration: "08:30",
                thumbnail: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=60",
                avatar: "https://i.pravatar.cc/150?u=4"
            },
            {
                id: 5,
                title: "Plov Tayyorlash Sirlari - Haqiqiy Oshpazdan Master-klass",
                channel: "Milliy Taomlar",
                views: "1.1M",
                time: "1 yil oldin",
                duration: "25:40",
                thumbnail: "https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&w=800&q=60",
                avatar: "https://i.pravatar.cc/150?u=5"
            },
            {
                id: 6,
                title: "Katta Futbol: Real Madrid vs Barcelona - O'yin Sharhi",
                channel: "Sport TV",
                views: "3M",
                time: "12 soat oldin",
                duration: "14:10",
                thumbnail: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&q=60",
                avatar: "https://i.pravatar.cc/150?u=6"
            },
            {
                id: 7,
                title: "Kosmos haqida 10 ta hayratlanarli fakt",
                channel: "Ilm-Fan",
                views: "150K",
                time: "4 oy oldin",
                duration: "09:55",
                thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=60",
                avatar: "https://i.pravatar.cc/150?u=7"
            },
            {
                id: 8,
                title: "Python Dasturlash Tili - Boshlovchilar Uchun 1-dars",
                channel: "Code Academy",
                views: "200K",
                time: "1 oy oldin",
                duration: "45:12",
                thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=60",
                avatar: "https://i.pravatar.cc/150?u=8"
            }
        ];

        // Videolarni render qilish
        const videoGrid = document.getElementById('videoGrid');

        function renderVideos() {
            videoGrid.innerHTML = '';
            // Takrorlash orqali ko'p video chiqarish
            [...videoData, ...videoData, ...videoData].forEach(video => {
                const card = document.createElement('div');
                card.className = 'video-card';
                card.innerHTML = `
                    <div class="thumbnail-container">
                        <img src="${video.thumbnail}" alt="${video.title}">
                        <span class="video-duration">${video.duration}</span>
                    </div>
                    <div class="video-details">
                        <img src="${video.avatar}" class="channel-avatar" alt="avatar">
                        <div class="video-info">
                            <h3 class="video-title">${video.title}</h3>
                            <div class="video-meta">
                                <div>${video.channel}</div>
                                <span>${video.views} marta ko'rildi</span>
                                <span class="dot">${video.time}</span>
                            </div>
                        </div>
                    </div>
                `;
                videoGrid.appendChild(card);
            });
        }

        // Sidebar Toggle
        const sidebarToggle = document.getElementById('sidebarToggle');
        const sidebar = document.getElementById('sidebar');

        sidebarToggle.onclick = () => {
            sidebar.classList.toggle('collapsed');
        };

        // Theme Toggle (Dark Mode)
        const themeToggle = document.getElementById('themeToggle');
        themeToggle.onclick = () => {
            const isDark = document.body.getAttribute('data-theme') === 'dark';
            if (isDark) {
                document.body.removeAttribute('data-theme');
            } else {
                document.body.setAttribute('data-theme', 'dark');
            }
        };

        // Tags click effect
        document.querySelectorAll('.tag').forEach(tag => {
            tag.onclick = function() {
                document.querySelector('.tag.active').classList.remove('active');
                this.classList.add('active');
            }
        });

        // Initialize
        renderVideos();
