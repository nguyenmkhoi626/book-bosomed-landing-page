/* ==========================================================================
   Book - Bosomed | Interactive Scripts (Vanilla JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');
    const menuToggle = document.getElementById('menuToggle');
    const drawerClose = document.getElementById('drawerClose');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const desktopNavLinks = document.querySelectorAll('.nav-link[href^="#"]');

    /* ----------------------------------------------------------------------
       1. Sticky Navbar & Back-to-Top Visibility
       ---------------------------------------------------------------------- */
    const handleScroll = () => {
        const y = window.scrollY;
        navbar.classList.toggle('scrolled', y > 40);
        backToTop.classList.toggle('visible', y > 460);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ----------------------------------------------------------------------
       2. Mobile Navigation Drawer
       ---------------------------------------------------------------------- */
    const openDrawer = () => {
        mobileOverlay.hidden = false;
        requestAnimationFrame(() => {
            mobileOverlay.classList.add('open');
            mobileDrawer.classList.add('open');
        });
        mobileDrawer.setAttribute('aria-hidden', 'false');
        menuToggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    };

    const closeDrawer = () => {
        mobileOverlay.classList.remove('open');
        mobileDrawer.classList.remove('open');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        setTimeout(() => {
            if (!mobileDrawer.classList.contains('open')) {
                mobileOverlay.hidden = true;
            }
        }, 280);
    };

    menuToggle.addEventListener('click', openDrawer);
    drawerClose.addEventListener('click', closeDrawer);
    mobileOverlay.addEventListener('click', closeDrawer);
    mobileNavLinks.forEach((link) => link.addEventListener('click', closeDrawer));

    /* ----------------------------------------------------------------------
       3. Active Section Highlight on Scroll
       ---------------------------------------------------------------------- */
    const sections = document.querySelectorAll('section[id]');
    if ('IntersectionObserver' in window) {
        const navObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute('id');
                        desktopNavLinks.forEach((link) => {
                            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                        });
                    }
                });
            },
            { rootMargin: '-35% 0px -55% 0px' }
        );

        sections.forEach((sec) => navObserver.observe(sec));

        /* Scroll Reveal */
        const revealEls = document.querySelectorAll('.reveal');
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );

        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    }

    /* ----------------------------------------------------------------------
       4. Literary Works Category Filter
       ---------------------------------------------------------------------- */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const bookCards = document.querySelectorAll('.book-card');

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            filterButtons.forEach((b) => {
                const isActive = b === btn;
                b.classList.toggle('active', isActive);
                b.setAttribute('aria-selected', String(isActive));
            });

            bookCards.forEach((card) => {
                const categories = (card.dataset.category || '').split(' ');
                const show = filter === 'all' || categories.includes(filter);
                card.classList.toggle('hidden-card', !show);
                if (show) {
                    card.classList.add('is-visible');
                }
            });
        });
    });

    /* ----------------------------------------------------------------------
       5. Pricing Billing Toggle & Plan Selection -> Contact Pre-fill
       ---------------------------------------------------------------------- */
    const billingBtns = document.querySelectorAll('.billing-btn');
    const priceAmounts = document.querySelectorAll('.pricing-price .amount');
    const pricingSelectBtns = document.querySelectorAll('.pricing-select-btn');
    const topicSelect = document.getElementById('topic');
    const messageInput = document.getElementById('message');
    let currentBilling = 'monthly';

    billingBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            currentBilling = btn.dataset.billing;
            billingBtns.forEach((b) => b.classList.toggle('active', b === btn));
            priceAmounts.forEach((el) => {
                el.textContent = el.dataset[currentBilling];
            });
        });
    });

    pricingSelectBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const planName = btn.dataset.plan;
            const billingText = currentBilling === 'yearly' ? 'chu kỳ theo năm (tiết kiệm 20%)' : 'chu kỳ theo tháng';
            if (topicSelect) {
                const matchingOption = Array.from(topicSelect.options).find((opt) => opt.value === planName);
                if (matchingOption) {
                    topicSelect.value = planName;
                }
            }
            if (messageInput && !messageInput.value.trim()) {
                messageInput.value = `Xin chào Book - Bosomed, tôi muốn tìm hiểu và đăng ký ${planName} (${billingText}).`;
            }
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => document.getElementById('fullName')?.focus(), 550);
        });
    });

    /* ----------------------------------------------------------------------
       6. Reusable Detail Modal (Authors & Books)
       ---------------------------------------------------------------------- */
    const detailCatalog = {
        'jane-austen': {
            kicker: 'Tác giả · Văn học Anh',
            title: 'Jane Austen (1775–1817)',
            image: 'img1/tacgia001.jpg',
            body: 'Jane Austen là một trong những nữ tiểu thuyết gia có tầm ảnh hưởng lớn nhất trong lịch sử văn học Anh. Với giọng văn hóm hỉnh, tinh tế và khả năng quan sát xã hội sắc bén, bà khắc họa sâu sắc số phận, tình yêu và sự tự chủ của người phụ nữ.',
            highlights: ['Pride and Prejudice', 'Sense and Sensibility', 'Emma']
        },
        'mark-twain': {
            kicker: 'Tác giả · Văn học Mỹ',
            title: 'Mark Twain (1835–1910)',
            image: 'img1/tacgia002.jpg',
            body: 'Được mệnh danh là "cha đẻ của văn học Mỹ hiện đại", Mark Twain mang đến những câu chuyện phiêu lưu sống động bên dòng sông Mississippi cùng tiếng cười châm biếm giàu tính nhân văn.',
            highlights: ['Tom Sawyer', 'Huckleberry Finn', 'Hoàng tử và Chú bé nghèo khổ']
        },
        'nguyen-du': {
            kicker: 'Đại thi hào · Văn học Việt Nam',
            title: 'Nguyễn Du (1765–1820)',
            image: 'img1/tacgia003.jpg',
            body: 'Đại thi hào dân tộc Việt Nam, được UNESCO vinh danh là Danh nhân văn hóa thế giới. Truyện Kiều của ông là đỉnh cao nghệ thuật ngôn từ chữ Nôm và tấm lòng nhân đạo bao la dành cho con người.',
            highlights: ['Truyện Kiều', 'Thanh Hiên thi tập', 'Văn chiêu hồn']
        },
        'kim-thuy': {
            kicker: 'Tác giả · Văn học Đương đại',
            title: 'Kim Thúy (sinh năm 1968)',
            image: 'img1/tacgia007.jpg',
            body: 'Nhà văn người Canada gốc Việt nổi tiếng với văn phong ngắn gọn, trong trẻo và giàu chất thơ. Tác phẩm đầu tay "Ru" của bà đã giành giải thưởng Toàn quyền Canada và được dịch ra hơn 25 ngôn ngữ.',
            highlights: ['Ru (2009)', 'Mãn (2013)', 'Vi (2016)']
        },
        'george-orwell': {
            kicker: 'Tác giả · Chính luận & Phản địa đàng',
            title: 'George Orwell (1903–1950)',
            image: 'img1/tacgia005.jpg',
            body: 'Nhà văn và nhà báo người Anh nổi tiếng với ngôn ngữ trong sáng và tinh thần phản biện mạnh mẽ về tự do, sự thật và công bằng xã hội. Những dự báo văn chương của ông vẫn mang tính thời sự sâu sắc.',
            highlights: ['1984', 'Trại Súc Vật (Animal Farm)', 'Tưởng nhớ Catalonia']
        },
        'more-authors': {
            kicker: 'Thư viện thành viên · 60+ tác giả',
            title: 'Khám Phá Hệ Sinh Thái Tác Giả',
            image: 'img1/tacgia00n.jpg',
            body: 'Cộng đồng Book - Bosomed liên tục mở rộng chuyên mục giới thiệu tác giả từ văn học cổ điển Nga, Pháp, Anh đến các cây bút đương đại Việt Nam và châu Á — đi kèm lịch đọc sách chung hàng tháng.',
            highlights: ['Leo Tolstoy', 'Virginia Woolf', 'Victor Hugo', 'Nguyễn Nhật Ánh']
        },
        pride: {
            kicker: 'Tác phẩm kinh điển · 1813',
            title: 'Pride and Prejudice — Jane Austen',
            image: 'img1/book001.jpg',
            body: 'Câu chuyện về Elizabeth Bennet thông minh, độc lập và quý ông Fitzwilliam Darcy kiêu hãnh. Qua những hiểu lầm và đối thoại dí dỏm, tác phẩm mở ra bài học sâu sắc về việc vượt qua định kiến để thấu hiểu nhau.',
            highlights: ['Tiểu thuyết tình cảm xã hội', 'Văn học Anh', '350+ thảo luận tại CLB']
        },
        kieu: {
            kicker: 'Kiệt tác văn học Việt Nam',
            title: 'Truyện Kiều — Nguyễn Du',
            image: 'img1/book002.jpg',
            body: 'Với 3.254 câu thơ lục bát tuyệt mỹ, Truyện Kiều kể lại 15 năm lưu lạc đầy bi kịch của Thúy Kiều — biểu tượng cho tài sắc, chữ hiếu và khát vọng tự do trong xã hội phong kiến.',
            highlights: ['Thơ lục bát chữ Nôm', 'Giá trị nhân đạo', 'Kinh điển Việt Nam']
        },
        'war-peace': {
            kicker: 'Sử thi lịch sử · 1869',
            title: 'War and Peace — Leo Tolstoy',
            image: 'img1/book003.jpg',
            body: 'Bức tranh toàn cảnh đồ sộ về xã hội nước Nga đầu thế kỷ XIX qua số phận năm gia đình quý tộc giữa biến cố chiến tranh Napoléon và những khoảnh khắc đời thường sâu lắng.',
            highlights: ['Sử thi hiện thực', 'Triết lý lịch sử', 'Kinh điển Nga']
        },
        dalloway: {
            kicker: 'Văn học hiện đại · 1925',
            title: 'Mrs. Dalloway — Virginia Woolf',
            image: 'img1/book004.jpg',
            body: 'Diễn ra trọn vẹn trong một ngày tháng Sáu ở London, tiểu thuyết sử dụng kỹ thuật dòng ý thức bậc thầy để đan xen ký ức, thời gian và những rung động tinh vi trong tâm hồn con người.',
            highlights: ['Dòng ý thức', 'Tâm lý hiện đại', 'London sau Thế chiến I']
        },
        ru: {
            kicker: 'Tiểu thuyết đương đại · 2009',
            title: 'Ru — Kim Thúy',
            image: 'img1/book005.jpg',
            body: '"Ru" trong tiếng Việt là lời hát ru êm đềm, còn trong tiếng Pháp là dòng suối nhỏ. Cuốn sách ghép nên từ những mảnh ký ức mong manh nhưng kiên cường về hành trình tìm kiếm quê hương mới.',
            highlights: ['Giải Toàn quyền Canada', 'Văn phong giàu chất thơ', 'Ký ức & Hội nhập']
        },
        'tom-sawyer': {
            kicker: 'Phiêu lưu kinh điển · 1876',
            title: 'The Adventures of Tom Sawyer — Mark Twain',
            image: 'img1/book006.jpg',
            body: 'Những cuộc phiêu lưu đầy tiếng cười, sự tò mò và lòng dũng cảm của cậu bé Tom Sawyer cùng bạn thân Huckleberry Finn — một khúc ca rực rỡ về tuổi thơ tự do.',
            highlights: ['Phiêu lưu tuổi thơ', 'Hài hước châm biếm', 'Sông Mississippi']
        }
    };

    const modal = document.getElementById('infoModal');
    const modalMedia = document.getElementById('modalMedia');
    const modalKicker = document.getElementById('modalKicker');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const modalHighlights = document.getElementById('modalHighlights');
    const modalClose = document.getElementById('modalClose');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalActionBtn = document.getElementById('modalActionBtn');

    const openModal = (key) => {
        const item = detailCatalog[key];
        if (!item) return;

        modalMedia.innerHTML = `<img src="${item.image}" alt="${item.title}">`;
        modalKicker.textContent = item.kicker;
        modalTitle.textContent = item.title;
        modalBody.textContent = item.body;
        modalHighlights.innerHTML = item.highlights.map((tag) => `<span>${tag}</span>`).join('');

        modal.hidden = false;
        document.body.style.overflow = 'hidden';
        modalClose.focus();
    };

    const closeModal = () => {
        modal.hidden = true;
        document.body.style.overflow = '';
    };

    document.querySelectorAll('.author-card[data-author]').forEach((card) => {
        const trigger = () => openModal(card.dataset.author);
        card.addEventListener('click', trigger);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                trigger();
            }
        });
    });

    document.querySelectorAll('.book-detail-btn[data-book]').forEach((btn) => {
        btn.addEventListener('click', () => openModal(btn.dataset.book));
    });

    modalClose.addEventListener('click', closeModal);
    modalCloseBtn.addEventListener('click', closeModal);
    modalActionBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (!modal.hidden) closeModal();
            if (mobileDrawer.classList.contains('open')) closeDrawer();
        }
    });

    /* ----------------------------------------------------------------------
       7. Contact Form Validation & Feedback
       ---------------------------------------------------------------------- */
    const contactForm = document.getElementById('contactForm');
    const fullName = document.getElementById('fullName');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const fullNameError = document.getElementById('fullNameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const formFeedback = document.getElementById('formFeedback');

    const clearFieldError = (input, errorEl) => {
        input.classList.remove('invalid');
        errorEl.textContent = '';
    };

    fullName.addEventListener('input', () => clearFieldError(fullName, fullNameError));
    email.addEventListener('input', () => clearFieldError(email, emailError));
    message.addEventListener('input', () => clearFieldError(message, messageError));

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;
        formFeedback.hidden = true;

        if (fullName.value.trim().length < 2) {
            fullName.classList.add('invalid');
            fullNameError.textContent = 'Vui lòng nhập họ và tên của bạn.';
            isValid = false;
        } else {
            clearFieldError(fullName, fullNameError);
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email.value.trim())) {
            email.classList.add('invalid');
            emailError.textContent = 'Vui lòng nhập địa chỉ email hợp lệ.';
            isValid = false;
        } else {
            clearFieldError(email, emailError);
        }

        if (message.value.trim().length < 10) {
            message.classList.add('invalid');
            messageError.textContent = 'Nội dung tin nhắn cần ít nhất 10 ký tự.';
            isValid = false;
        } else {
            clearFieldError(message, messageError);
        }

        if (!isValid) return;

        const senderName = fullName.value.trim();
        const selectedTopic = topicSelect.value;

        formFeedback.className = 'form-feedback success';
        formFeedback.textContent = `Cảm ơn ${senderName}! Book - Bosomed đã ghi nhận yêu cầu "${selectedTopic}" của bạn và sẽ phản hồi sớm nhất.`;
        formFeedback.hidden = false;
        contactForm.reset();
    });
});
