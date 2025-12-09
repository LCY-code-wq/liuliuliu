// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有功能
    initDaysCount();
    initPageNavigation();
    initCameraAndPhotoButtons();
    initPhotoCarousel();
    
    // 为线条小狗添加交互效果
    const dogBgs = document.querySelectorAll('.dog-bg');
    
    dogBgs.forEach(function(dog) {
        dog.addEventListener('click', function() {
            // 点击小狗时添加随机旋转和缩放效果
            const randomRotate = (Math.random() - 0.5) * 30;
            const randomScale = 0.8 + Math.random() * 0.4;
            
            dog.style.transition = 'all 0.5s ease';
            dog.style.transform = `rotate(${randomRotate}deg) scale(${randomScale})`;
            
            // 恢复原来的动画
            setTimeout(function() {
                dog.style.transition = '';
            }, 500);
        });
    });
});

// 1. 相处天数计算功能
function initDaysCount() {
    const startDate = new Date('2025-02-14');
    const daysCountElement = document.getElementById('days-count');
    
    function updateDaysCount() {
        const now = new Date();
        const timeDiff = now - startDate;
        const daysDiff = Math.floor(timeDiff / (1000 * 3600 * 24));
        
        daysCountElement.textContent = daysDiff;
    }
    
    // 初始更新
    updateDaysCount();
    
    // 每秒更新一次（确保实时性）
    setInterval(updateDaysCount, 1000);
}

// 2. 页面导航功能
function initPageNavigation() {
    const albumPage = document.getElementById('album-page');
    const timerPage = document.getElementById('timer-page');
    const timerBtn = document.getElementById('timer-btn');
    const backBtn = document.getElementById('back-btn');
    
    // 心形气泡按钮跳转到计时页面
    timerBtn.addEventListener('click', function() {
        albumPage.classList.remove('active');
        timerPage.classList.add('active');
    });
    
    // 返回按钮跳回相册页面
    backBtn.addEventListener('click', function() {
        timerPage.classList.remove('active');
        albumPage.classList.add('active');
    });
}

// 3. 拍照和添加照片按钮功能
function initCameraAndPhotoButtons() {
    const cameraBtn = document.getElementById('camera-btn');
    const addPhotoBtn = document.getElementById('add-photo-btn');
    
    // 拍照按钮功能
    cameraBtn.addEventListener('click', function() {
        // 调用设备相机
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            navigator.mediaDevices.getUserMedia({ video: true })
                .then(function(stream) {
                    alert('相机已启动，实际项目中可在这里实现相机界面');
                    // 实际项目中可以在这里创建视频元素并显示相机画面
                    // 这里仅作示例，弹出提示
                })
                .catch(function(error) {
                    alert('无法访问相机：' + error.message);
                });
        } else {
            alert('您的浏览器不支持相机功能');
        }
    });
    
    // 添加照片按钮功能
    addPhotoBtn.addEventListener('click', function() {
        // 创建隐藏的文件输入元素
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = 'image/*';
        fileInput.multiple = true;
        
        // 监听文件选择
        fileInput.addEventListener('change', function(e) {
            const files = Array.from(e.target.files);
            if (files.length > 0) {
                files.forEach(function(file) {
                    addPhotoToGrid(file);
                });
            }
        });
        
        // 触发文件选择对话框
        fileInput.click();
    });
}

// 4. 相册网格功能（旧版本，已被轮播功能替代）
function initPhotoGridOld() {
    // 可以在这里添加相册的其他功能，如照片放大查看等
    const photoItems = document.querySelectorAll('.photo-item');
    
    photoItems.forEach(function(item) {
        item.addEventListener('click', function() {
            // 实际项目中可以在这里实现照片放大查看功能
            alert('点击了照片，实际项目中可在这里实现放大查看');
        });
    });
}

// 添加照片到网格
function addPhotoToGrid(file) {
    const photoGrid = document.querySelector('.photo-grid');
    
    // 创建照片项
    const photoItem = document.createElement('div');
    photoItem.className = 'photo-item';
    
    // 创建图片元素
    const img = document.createElement('img');
    img.src = URL.createObjectURL(file);
    img.alt = '新添加的照片';
    
    // 添加点击事件
    photoItem.addEventListener('click', function() {
        alert('点击了新添加的照片');
    });
    
    // 添加到网格
    photoItem.appendChild(img);
    photoGrid.appendChild(photoItem);
    
    // 添加动画效果
    photoItem.style.opacity = '0';
    photoItem.style.transform = 'scale(0.8)';
    
    setTimeout(function() {
        photoItem.style.transition = 'all 0.5s ease';
        photoItem.style.opacity = '1';
        photoItem.style.transform = 'scale(1)';
    }, 10);
}

// 注意：已将线条小狗交互效果移至主DOMContentLoaded事件监听器中
// 以下代码已删除，避免重复和冗余

// 5. 照片轮播功能
function initPhotoCarousel() {
    const carouselWrapper = document.querySelector('.carousel-wrapper');
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    let currentIndex = 0;
    const totalSlides = slides.length;
    const slideWidth = 100; // 百分比
    let autoSlideInterval;
    
    // 显示当前幻灯片
    function showSlide(index) {
        // 确保索引在有效范围内
        if (index < 0) {
            currentIndex = totalSlides - 1;
        } else if (index >= totalSlides) {
            currentIndex = 0;
        } else {
            currentIndex = index;
        }
        
        // 移动轮播容器
        const translateX = -currentIndex * slideWidth;
        carouselWrapper.style.transform = `translateX(${translateX}%)`;
    }
    
    // 自动轮播
    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            showSlide(currentIndex + 1);
        }, 3000); // 每3秒切换一次
    }
    
    // 停止自动轮播
    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }
    
    // 上一张
    prevBtn.addEventListener('click', () => {
        stopAutoSlide();
        showSlide(currentIndex - 1);
        startAutoSlide();
    });
    
    // 下一张
    nextBtn.addEventListener('click', () => {
        stopAutoSlide();
        showSlide(currentIndex + 1);
        startAutoSlide();
    });
    
    // 鼠标悬停时停止自动轮播
    carouselWrapper.addEventListener('mouseenter', stopAutoSlide);
    carouselWrapper.addEventListener('mouseleave', startAutoSlide);
    
    // 初始化轮播
    showSlide(0);
    startAutoSlide();
    
    // 添加照片点击事件
    slides.forEach((slide) => {
        slide.addEventListener('click', () => {
            alert('点击了轮播照片，实际项目中可在这里实现放大查看');
        });
    });
}