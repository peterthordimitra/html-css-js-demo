// External JavaScript File - script.js
// This file demonstrates JavaScript DOM manipulation and animation

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded and parsed');
    
    // Initialize all event listeners and functionality
    initializeElementCreation();
    initializeDOMTraversal();
    initializeJSAnimation();
    initializeEventHandling();
    initializeCounter();
    initializeSmoothScroll();
    
    // Add welcome message to console
    console.log('%c Welcome to the CSS & JavaScript Demo! ', 'background: #667eea; color: white; font-size: 20px; padding: 10px; border-radius: 5px;');
});

// 1. DOM Element Creation and Manipulation
function initializeElementCreation() {
    const createBtn = document.getElementById('createElementBtn');
    const clearBtn = document.getElementById('clearElementsBtn');
    const container = document.getElementById('dynamicContent');
    let elementCounter = 0;
    
    createBtn.addEventListener('click', function() {
        elementCounter++;
        
        // Create new div element
        const newElement = document.createElement('div');
        newElement.className = 'dynamic-item';
        
        // Create text content
        const heading = document.createElement('h4');
        heading.textContent = `Dynamic Element #${elementCounter}`;
        
        const paragraph = document.createElement('p');
        paragraph.textContent = `Created at: ${new Date().toLocaleTimeString()}`;
        
        // Create remove button
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.className = 'btn-secondary';
        removeBtn.style.marginTop = '10px';
        removeBtn.onclick = function() {
            newElement.style.animation = 'fadeOut 0.5s ease-out';
            setTimeout(() => newElement.remove(), 500);
        };
        
        // Add animation for fadeOut
        if (!document.querySelector('style[data-fade-out]')) {
            const style = document.createElement('style');
            style.setAttribute('data-fade-out', 'true');
            style.textContent = `
                @keyframes fadeOut {
                    to {
                        opacity: 0;
                        transform: translateX(50px);
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        // Append children to new element
        newElement.appendChild(heading);
        newElement.appendChild(paragraph);
        newElement.appendChild(removeBtn);
        
        // Append to container
        container.appendChild(newElement);
        
        // Log to console
        console.log(`Created element #${elementCounter}`);
    });
    
    clearBtn.addEventListener('click', function() {
        while (container.firstChild) {
            container.removeChild(container.firstChild);
        }
        elementCounter = 0;
        console.log('Cleared all dynamic elements');
    });
}

// 2. DOM Traversal and Modification
function initializeDOMTraversal() {
    const modifyBtn = document.getElementById('modifyChildrenBtn');
    const resetBtn = document.getElementById('resetChildrenBtn');
    const parentBox = document.getElementById('parentBox');
    const originalChildren = [];
    
    // Store original content
    const childBoxes = parentBox.querySelectorAll('.child-box');
    childBoxes.forEach(child => {
        originalChildren.push({
            text: child.textContent,
            style: child.style.cssText
        });
    });
    
    modifyBtn.addEventListener('click', function() {
        // Get all child elements with class 'child-box'
        const children = parentBox.querySelectorAll('.child-box');
        
        // Modify each child
        children.forEach((child, index) => {
            // Change background color
            const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f7b731', '#5f27cd'];
            child.style.backgroundColor = colors[index % colors.length];
            child.style.color = 'white';
            child.style.transform = 'scale(1.05)';
            child.style.transition = 'all 0.3s ease';
            
            // Modify text content
            child.textContent = `Modified Child ${index + 1} - ${new Date().toLocaleTimeString()}`;
            
            // Add data attribute
            child.setAttribute('data-modified', 'true');
            child.setAttribute('data-modification-time', Date.now());
        });
        
        console.log('Modified all child elements');
    });
    
    resetBtn.addEventListener('click', function() {
        const children = parentBox.querySelectorAll('.child-box');
        children.forEach((child, index) => {
            child.textContent = originalChildren[index].text;
            child.style.cssText = originalChildren[index].style;
            child.removeAttribute('data-modified');
            child.removeAttribute('data-modification-time');
        });
        console.log('Reset all child elements');
    });
}

// 3. JavaScript Animation
function initializeJSAnimation() {
    const animatedBox = document.getElementById('animatedBox');
    const moveRightBtn = document.getElementById('moveRightBtn');
    const moveLeftBtn = document.getElementById('moveLeftBtn');
    const changeColorBtn = document.getElementById('changeColorBtn');
    const resetBoxBtn = document.getElementById('resetBoxBtn');
    
    let position = 0;
    const colors = [
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
    ];
    let colorIndex = 0;
    
    // Move Right Animation
    moveRightBtn.addEventListener('click', function() {
        position += 50;
        animatePosition();
    });
    
    // Move Left Animation
    moveLeftBtn.addEventListener('click', function() {
        position -= 50;
        animatePosition();
    });
    
    // Smooth position animation
    function animatePosition() {
        animatedBox.style.transform = `translateX(${position}px)`;
        animatedBox.style.transition = 'transform 0.5s ease-in-out';
    }
    
    // Change Color with Animation
    changeColorBtn.addEventListener('click', function() {
        colorIndex = (colorIndex + 1) % colors.length;
        animatedBox.style.background = colors[colorIndex];
        
        // Add a bounce effect
        animatedBox.style.animation = 'none';
        setTimeout(() => {
            animatedBox.style.animation = 'bounceEffect 0.5s ease';
        }, 10);
    });
    
    // Add bounce animation
    if (!document.querySelector('style[data-bounce-effect]')) {
        const style = document.createElement('style');
        style.setAttribute('data-bounce-effect', 'true');
        style.textContent = `
            @keyframes bounceEffect {
                0%, 100% { transform: translateX(${position}px) scale(1); }
                50% { transform: translateX(${position}px) scale(1.2); }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Reset Box
    resetBoxBtn.addEventListener('click', function() {
        position = 0;
        colorIndex = 0;
        animatedBox.style.transform = 'translateX(0)';
        animatedBox.style.background = colors[0];
        animatedBox.style.animation = 'none';
    });
}

// 4. Event Handling and Dynamic Styling
function initializeEventHandling() {
    const nameInput = document.getElementById('nameInput');
    const greetBtn = document.getElementById('greetBtn');
    const greetingOutput = document.getElementById('greetingOutput');
    
    // Button click event
    greetBtn.addEventListener('click', function() {
        const name = nameInput.value.trim();
        
        if (name === '') {
            greetingOutput.textContent = 'Please enter your name!';
            greetingOutput.style.color = '#e74c3c';
            greetingOutput.style.animation = 'shake 0.5s ease';
        } else {
            greetingOutput.textContent = `Hello, ${name}! Welcome to the DOM manipulation demo! 🎉`;
            greetingOutput.style.color = '#2ecc71';
            greetingOutput.style.animation = 'fadeIn 0.5s ease';
        }
    });
    
    // Input event - real-time feedback
    nameInput.addEventListener('input', function() {
        if (this.value.length > 0) {
            this.style.borderColor = '#2ecc71';
            this.style.boxShadow = '0 0 10px rgba(46, 204, 113, 0.3)';
        } else {
            this.style.borderColor = '#4ecdc4';
            this.style.boxShadow = 'none';
        }
    });
    
    // Enter key event
    nameInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            greetBtn.click();
        }
    });
    
    // Add shake animation
    if (!document.querySelector('style[data-shake]')) {
        const style = document.createElement('style');
        style.setAttribute('data-shake', 'true');
        style.textContent = `
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-10px); }
                75% { transform: translateX(10px); }
            }
        `;
        document.head.appendChild(style);
    }
}

// 5. Interactive Counter
function initializeCounter() {
    const counterDisplay = document.getElementById('counterDisplay');
    const incrementBtn = document.getElementById('incrementBtn');
    const decrementBtn = document.getElementById('decrementBtn');
    const resetCounterBtn = document.getElementById('resetCounterBtn');
    
    let count = 0;
    
    function updateCounter() {
        counterDisplay.textContent = count;
        
        // Add animation
        counterDisplay.style.animation = 'none';
        setTimeout(() => {
            counterDisplay.style.animation = 'pulse 0.3s ease';
        }, 10);
        
        // Change color based on value
        if (count > 0) {
            counterDisplay.style.color = '#2ecc71';
        } else if (count < 0) {
            counterDisplay.style.color = '#e74c3c';
        } else {
            counterDisplay.style.color = '#667eea';
        }
    }
    
    incrementBtn.addEventListener('click', function() {
        count++;
        updateCounter();
        console.log(`Counter incremented to: ${count}`);
    });
    
    decrementBtn.addEventListener('click', function() {
        count--;
        updateCounter();
        console.log(`Counter decremented to: ${count}`);
    });
    
    resetCounterBtn.addEventListener('click', function() {
        count = 0;
        updateCounter();
        console.log('Counter reset to 0');
    });
}

// 6. Smooth Scroll Animation
function initializeSmoothScroll() {
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    
    scrollTopBtn.addEventListener('click', function() {
        // Animated scroll to top
        const scrollDuration = 1000; // 1 second
        const scrollStep = -window.scrollY / (scrollDuration / 15);
        
        const scrollInterval = setInterval(function() {
            if (window.scrollY !== 0) {
                window.scrollBy(0, scrollStep);
            } else {
                clearInterval(scrollInterval);
            }
        }, 15);
        
        console.log('Scrolling to top with animation');
    });
}

// Additional DOM Manipulation Examples

// Function to get element information
function getElementInfo(element) {
    return {
        tagName: element.tagName,
        id: element.id,
        className: element.className,
        childrenCount: element.children.length,
        textContent: element.textContent.substring(0, 50) + '...'
    };
}

// Function to demonstrate different ways to select elements
function demonstrateSelectors() {
    console.group('DOM Selector Examples');
    
    // getElementById
    const header = document.getElementById('javascript');
    console.log('getElementById:', getElementInfo(header));
    
    // getElementsByClassName
    const sections = document.getElementsByClassName('demo-section');
    console.log('getElementsByClassName count:', sections.length);
    
    // getElementsByTagName
    const buttons = document.getElementsByTagName('button');
    console.log('getElementsByTagName count:', buttons.length);
    
    // querySelector
    const firstSection = document.querySelector('.demo-section');
    console.log('querySelector:', getElementInfo(firstSection));
    
    // querySelectorAll
    const allSections = document.querySelectorAll('.demo-section');
    console.log('querySelectorAll count:', allSections.length);
    
    console.groupEnd();
}

// Run selector demonstration
setTimeout(demonstrateSelectors, 1000);

// Add hover effects using JavaScript
document.querySelectorAll('.demo-section').forEach(section => {
    section.addEventListener('mouseenter', function() {
        this.style.borderLeft = '5px solid #667eea';
    });
    
    section.addEventListener('mouseleave', function() {
        this.style.borderLeft = 'none';
    });
});

// Log page load time
window.addEventListener('load', function() {
    console.log(`%c Page fully loaded in ${performance.now().toFixed(2)}ms`, 'color: #2ecc71; font-weight: bold;');
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections for scroll animation
document.querySelectorAll('.demo-section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

console.log('JavaScript DOM manipulation initialized successfully! 🚀');
