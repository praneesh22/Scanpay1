document.addEventListener('DOMContentLoaded', function() {
    const startScanBtn = document.getElementById('start-scan-btn');
    const scanLine = document.querySelector('.scan-line');
    const scanningStatus = document.getElementById('scanning-status');
    const processingStatus = document.getElementById('processing-status');
    const decryptingStatus = document.getElementById('decrypting-status');
    const prankReveal = document.getElementById('prank-reveal');
    const prankFriendBtn = document.getElementById('prank-friend-btn');
    const adModal = document.getElementById('ad-modal');
    const closeAdBtn = document.getElementById('close-ad-btn');
    const qrCodeDisplay = document.querySelector('.qr-code-display');
    
    let isScanning = false;

    // Check if user was already pranked
    const wasPranked = localStorage.getItem('wasPranked');
    if (wasPranked === 'true') {
        // Show link expires page immediately on subsequent visits
        window.location.href = 'link-expires.html';
        return;
    }

    // Ensure QR code is visible on page load
    qrCodeDisplay.classList.add('show');

    startScanBtn.addEventListener('click', function() {
        if (!isScanning) {
            showAdModal();
        }
    });

    closeAdBtn.addEventListener('click', function() {
        closeAdModal();
        startScanning();
    });

    function showAdModal() {
        adModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        
        // Show close button after 7 seconds
        setTimeout(() => {
            closeAdBtn.classList.remove('hidden');
        }, 7000);
    }

    function closeAdModal() {
        adModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
        
        // Hide close button again for next time
        closeAdBtn.classList.add('hidden');
    }

    prankFriendBtn.addEventListener('click', function() {
        window.location.href = 'https://foolypay-website.vercel.app';
    });

    function startScanning() {
        isScanning = true;
        startScanBtn.disabled = true;
        startScanBtn.textContent = 'Scanning...';
        
        // Hide initial status and show scanning
        scanningStatus.classList.add('hidden');
        processingStatus.classList.remove('hidden');
        
        // Start scan line animation
        scanLine.classList.add('active');
        
        // QR code is already visible initially
        
        // Add camera shake effect
        const cameraView = document.querySelector('.camera-view');
        cameraView.style.animation = 'pulse 0.5s ease-in-out infinite';
        
        // After 2 seconds, show processing
        setTimeout(() => {
            processingStatus.classList.add('hidden');
            decryptingStatus.classList.remove('hidden');
            
            // Add more intense animation
            cameraView.style.animation = 'pulse 0.3s ease-in-out infinite';
            
            // After another 2-3 seconds, reveal prank
            setTimeout(() => {
                revealPrank();
            }, 2000 + Math.random() * 1000); // 2-3 seconds random
        }, 2000);
    }

    function revealPrank() {
        // Hide all status messages
        scanningStatus.classList.add('hidden');
        processingStatus.classList.add('hidden');
        decryptingStatus.classList.add('hidden');
        
        // Stop scan line
        scanLine.classList.remove('active');
        
        // Remove camera animation
        const cameraView = document.querySelector('.camera-view');
        cameraView.style.animation = '';
        
        // Show prank reveal
        prankReveal.classList.remove('hidden');
        
        // Mark user as pranked in localStorage
        localStorage.setItem('wasPranked', 'true');
        
        // Add confetti effect
        createConfetti();
        
        // Don't redirect to link expires on first prank
        // User stays on main page after prank reveal
        
        // Play a subtle sound effect if we add one later
        // playPrankSound();
    }

    function createConfetti() {
        const colors = ['#ff6b6b', '#ffd93d', '#00ff88', '#00ccff', '#ff00ff'];
        const confettiCount = 50;
        
        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.position = 'fixed';
                confetti.style.width = '8px';
                confetti.style.height = '8px';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.top = '-10px';
                confetti.style.borderRadius = '50%';
                confetti.style.pointerEvents = 'none';
                confetti.style.zIndex = '9999';
                confetti.style.animation = `fall ${2 + Math.random() * 2}s linear`;
                
                document.body.appendChild(confetti);
                
                // Remove confetti after animation
                setTimeout(() => {
                    confetti.remove();
                }, 4000);
            }, i * 50);
        }
    }

    // Add falling animation for confetti
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fall {
            to {
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Add keyboard support
    document.addEventListener('keydown', function(e) {
        if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            if (!isScanning && !startScanBtn.disabled) {
                startScanning();
            }
        }
    });

    // Touch support for mobile - removed swipe gesture, only button click works

    // Add visual feedback for hover states
    startScanBtn.addEventListener('mouseenter', function() {
        if (!isScanning) {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        }
    });

    startScanBtn.addEventListener('mouseleave', function() {
        if (!isScanning) {
            this.style.transform = 'translateY(0) scale(1)';
        }
    });

    // Add page visibility API to reset when user comes back
    document.addEventListener('visibilitychange', function() {
        if (document.hidden && isScanning) {
            // Reset if user navigates away during scanning
            resetScanner();
        }
    });

    function resetScanner() {
        isScanning = false;
        startScanBtn.disabled = false;
        startScanBtn.textContent = 'Start Scanning';
        
        // Hide all status messages
        processingStatus.classList.add('hidden');
        decryptingStatus.classList.add('hidden');
        prankReveal.classList.add('hidden');
        
        // Show initial status
        scanningStatus.classList.remove('hidden');
        
        // Keep QR code visible (don't hide it)
        const qrCodeDisplay = document.querySelector('.qr-code-display');
        qrCodeDisplay.classList.add('show');
        
        // Stop animations
        scanLine.classList.remove('active');
        const cameraView = document.querySelector('.camera-view');
        cameraView.style.animation = '';
    }

    // Add some subtle animations to corners
    const corners = document.querySelectorAll('.corner-tl, .corner-tr, .corner-bl, .corner-br');
    corners.forEach((corner, index) => {
        corner.style.animation = `pulse ${2 + index * 0.5}s ease-in-out infinite`;
    });

    // Add a subtle parallax effect on mouse move (desktop only)
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', function(e) {
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            
            const scannerFrame = document.querySelector('.scanner-frame');
            scannerFrame.style.transform = `translate(${x}px, ${y}px)`;
        });
    }
});

