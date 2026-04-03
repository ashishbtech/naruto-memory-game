document.addEventListener('DOMContentLoaded', () => {

    
    const cursor = document.getElementById('custom-cursor');
    
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    
    function attachCursorHover() {
        const interactables = document.querySelectorAll('.card, .btn, a');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hover-active'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hover-active'));
        });
    }
    

    const imagePaths = [
        'assets/1.jpg', 'assets/2.jpg', 'assets/3.jpg', 'assets/4.jpg', 
        'assets/5.jpg', 'assets/6.jpg', 'assets/7.jpg', 'assets/8.jpg'
    ];

    let gameImages = [...imagePaths, ...imagePaths];

    let firstCard = null, secondCard = null;
    let lockBoard = false;
    let moves = 0, score = 0, matches = 0, seconds = 0;
    let timer = null, isTimerRunning = false;

    const board = document.getElementById('board');
    const collectionGrid = document.getElementById('collected-cards');
    const scoreDisplay = document.getElementById('score-count');
    const movesDisplay = document.getElementById('moves-count');
    const timerDisplay = document.getElementById('timer');
    const popup = document.getElementById('win-popup');
    const finalStats = document.getElementById('final-stats');

    function initGame() {
        board.innerHTML = '';
        collectionGrid.innerHTML = '';
        
        firstCard = null; secondCard = null; lockBoard = false;
        moves = 0; score = 0; matches = 0; seconds = 0; isTimerRunning = false;
        
        clearInterval(timer);
        scoreDisplay.innerText = `Score: ${score}`;
        movesDisplay.innerText = `Moves: ${moves}`;
        timerDisplay.innerText = `Time: ${seconds}s`;
        popup.classList.remove('show');

        gameImages.sort(() => Math.random() - 0.5);

        gameImages.forEach(imgSrc => {
            const cardEl = document.createElement('div');
            cardEl.classList.add('card');
            cardEl.dataset.name = imgSrc; 

            
            cardEl.innerHTML = `
                <div class="inner">
                    <div class="front">
                        <img src="${imgSrc}" alt="Naruto Character" onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect width=%22100%22 height=%22100%22 fill=%22%23222%22/><text x=%2250%22 y=%2250%22 font-size=%2240%22 fill=%22%23ff7b00%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22sans-serif%22>?</text></svg>';">
                    </div>
                    <div class="back"></div>
                </div>
            `;

            cardEl.addEventListener('click', flipCard);
            board.appendChild(cardEl);
        });

        
        attachCursorHover();

        if (typeof gsap !== 'undefined') {
            gsap.from('.card', { scale: 0, opacity: 0, duration: 0.5, stagger: 0.05, ease: "back.out(1.5)" });
        }
    }

    function startTimer() {
        if (!isTimerRunning) {
            isTimerRunning = true;
            timer = setInterval(() => { seconds++; timerDisplay.innerText = `Time: ${seconds}s`; }, 1000);
        }
    }

    function flipCard() {
        if (lockBoard) return;
        if (this === firstCard) return;

        startTimer();
        this.classList.add('flip');

        if (!firstCard) { firstCard = this; return; }

        secondCard = this;
        moves++; movesDisplay.innerText = `Moves: ${moves}`;
        checkMatch();
    }

    function checkMatch() {
        let isMatch = firstCard.dataset.name === secondCard.dataset.name;
        isMatch ? disableCards() : unflipCards();
    }

    function disableCards() {
        firstCard.removeEventListener('click', flipCard);
        secondCard.removeEventListener('click', flipCard);
        firstCard.classList.add('matched'); secondCard.classList.add('matched');

        const c1 = firstCard, c2 = secondCard;
        score += 100; scoreDisplay.innerText = `Score: ${score}`;
        matches++;

        if (typeof gsap !== 'undefined') {
            gsap.to([c1.querySelector('.inner'), c2.querySelector('.inner')], {
                scale: 1.1, yoyo: true, repeat: 1, duration: 0.2,
                onComplete: () => flyToCollection(c1, c2)
            });
        }

        if (matches === imagePaths.length) setTimeout(winGame, 1500);
        resetBoard();
    }

    function flyToCollection(card1, card2) {
        const dummy1 = document.createElement('div'); dummy1.className = 'dummy-card';
        const dummy2 = document.createElement('div'); dummy2.className = 'dummy-card';
        collectionGrid.appendChild(dummy1); collectionGrid.appendChild(dummy2);

        const targetRect1 = dummy1.getBoundingClientRect();
        const targetRect2 = dummy2.getBoundingClientRect();
        const startRect1 = card1.getBoundingClientRect();
        const startRect2 = card2.getBoundingClientRect();

        const clone1 = card1.cloneNode(true); const clone2 = card2.cloneNode(true);
        card1.style.visibility = 'hidden'; card2.style.visibility = 'hidden';

        document.body.appendChild(clone1); document.body.appendChild(clone2);

        gsap.set(clone1, { position: 'fixed', top: startRect1.top, left: startRect1.left, width: startRect1.width, height: startRect1.height, zIndex: 1000, margin: 0 });
        gsap.set(clone2, { position: 'fixed', top: startRect2.top, left: startRect2.left, width: startRect2.width, height: startRect2.height, zIndex: 1000, margin: 0 });

        gsap.to(clone1, {
            top: targetRect1.top, left: targetRect1.left, width: targetRect1.width, height: targetRect1.height, duration: 0.8, ease: "power2.out",
            onComplete: () => { collectionGrid.replaceChild(clone1, dummy1); gsap.set(clone1, { clearProps: "all" }); clone1.classList.add('collected-item'); }
        });

        gsap.to(clone2, {
            top: targetRect2.top, left: targetRect2.left, width: targetRect2.width, height: targetRect2.height, duration: 0.8, ease: "power2.out",
            onComplete: () => { collectionGrid.replaceChild(clone2, dummy2); gsap.set(clone2, { clearProps: "all" }); clone2.classList.add('collected-item'); }
        });
    }

    function unflipCards() {
        lockBoard = true; 
        score = Math.max(0, score - 10); scoreDisplay.innerText = `Score: ${score}`;
        setTimeout(() => {
            firstCard.classList.remove('flip'); secondCard.classList.remove('flip'); resetBoard();
        }, 1000); 
    }

    function resetBoard() { firstCard = null; secondCard = null; lockBoard = false; }
    function winGame() {
        clearInterval(timer);
        finalStats.innerText = `You won with a score of ${score} in ${moves} moves and ${seconds} seconds!`;
        popup.classList.add('show');
    }

    document.getElementById('restart-btn').addEventListener('click', initGame);
    document.getElementById('play-again-btn').addEventListener('click', initGame);

    initGame();
});