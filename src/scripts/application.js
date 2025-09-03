// DFR Application Form JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('application-form');
    const steps = document.querySelectorAll('.form-step');
    const progressFill = document.getElementById('progress-fill');
    const progressSteps = document.querySelectorAll('.step');
    const nextBtn = document.getElementById('next-btn');
    const prevBtn = document.getElementById('prev-btn');
    const submitBtn = document.getElementById('submit-btn');
    const reviewSummary = document.getElementById('review-summary');

    let currentStep = 1;
    const totalSteps = steps.length;

    // Initialize form
    initForm();

    // Event listeners
    nextBtn.addEventListener('click', nextStep);
    prevBtn.addEventListener('click', prevStep);
    submitBtn.addEventListener('click', submitForm);
    
    // Add checkbox selection styling
    initCheckboxStyling();

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        submitForm();
    });

    function initForm() {
        updateProgress();
        updateNavigation();
        updateStepVisibility();
    }
    
    function initCheckboxStyling() {
        // Handle checkbox styling for secondary interests and skills
        const checkboxes = document.querySelectorAll('.checkbox-option input[type="checkbox"], .skill-option input[type="checkbox"]');
        
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                const container = this.closest('.checkbox-option, .skill-option');
                if (this.checked) {
                    container.classList.add('selected');
                } else {
                    container.classList.remove('selected');
                }
            });
        });
    }

    function nextStep() {
        if (validateCurrentStep()) {
            if (currentStep < totalSteps) {
                currentStep++;
                updateProgress();
                updateNavigation();
                updateStepVisibility();
                
                // If moving to review step, populate review
                if (currentStep === 4) {
                    populateReview();
                }
            }
        }
    }

    function prevStep() {
        if (currentStep > 1) {
            currentStep--;
            updateProgress();
            updateNavigation();
            updateStepVisibility();
        }
    }

    function updateProgress() {
        const progress = (currentStep - 1) / (totalSteps - 1) * 100;
        progressFill.style.width = progress + '%';

        // Update step indicators
        progressSteps.forEach((step, index) => {
            const stepNumber = index + 1;
            step.classList.remove('active', 'completed');
            
            if (stepNumber === currentStep) {
                step.classList.add('active');
            } else if (stepNumber < currentStep) {
                step.classList.add('completed');
            }
        });
    }

    function updateNavigation() {
        // Show/hide navigation buttons
        prevBtn.style.display = currentStep === 1 ? 'none' : 'inline-block';
        nextBtn.style.display = currentStep === totalSteps ? 'none' : 'inline-block';
        submitBtn.style.display = currentStep === totalSteps ? 'inline-block' : 'none';

        // Update button text
        if (currentStep === totalSteps - 1) {
            nextBtn.textContent = 'Review';
        } else if (currentStep < totalSteps - 1) {
            nextBtn.textContent = 'Next';
        }
    }

    function updateStepVisibility() {
        steps.forEach((step, index) => {
            if (index + 1 === currentStep) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });
    }

    function validateCurrentStep() {
        const currentStepElement = document.getElementById(`step-${currentStep}`);
        const requiredFields = currentStepElement.querySelectorAll('[required]');
        let isValid = true;

        // Clear previous error messages
        clearErrorMessages();

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                showFieldError(field, 'This field is required');
                isValid = false;
            } else if (field.type === 'email' && !isValidEmail(field.value)) {
                showFieldError(field, 'Please enter a valid email address');
                isValid = false;
            }
        });

        // Special validation for step 2 (team selection)
        if (currentStep === 2) {
            const primaryTeam = document.querySelector('input[name="primaryTeam"]:checked');
            if (!primaryTeam) {
                showStepError('Please select a primary team interest');
                isValid = false;
            }
        }

        return isValid;
    }

    function showFieldError(field, message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = message;
        errorDiv.style.color = '#e74c3c';
        errorDiv.style.fontSize = '0.875rem';
        errorDiv.style.marginTop = '0.25rem';
        
        field.parentNode.appendChild(errorDiv);
        field.style.borderColor = '#e74c3c';
    }

    function showStepError(message) {
        const currentStepElement = document.getElementById(`step-${currentStep}`);
        const errorDiv = document.createElement('div');
        errorDiv.className = 'step-error';
        errorDiv.textContent = message;
        errorDiv.style.color = '#e74c3c';
        errorDiv.style.backgroundColor = '#fdf2f2';
        errorDiv.style.padding = '1rem';
        errorDiv.style.borderRadius = '8px';
        errorDiv.style.marginBottom = '1rem';
        errorDiv.style.border = '1px solid #fecaca';
        
        currentStepElement.insertBefore(errorDiv, currentStepElement.firstChild);
    }

    function clearErrorMessages() {
        // Remove field errors
        document.querySelectorAll('.field-error').forEach(error => error.remove());
        
        // Remove step errors
        document.querySelectorAll('.step-error').forEach(error => error.remove());
        
        // Reset field borders
        document.querySelectorAll('input, select, textarea').forEach(field => {
            field.style.borderColor = '';
        });
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function populateReview() {
        const formData = new FormData(form);
        let reviewHTML = '';

        // Personal Information
        reviewHTML += `
            <div class="review-section">
                <h4>Personal Information</h4>
                <div class="review-item">
                    <span class="review-label">Name:</span>
                    <span class="review-value">${formData.get('firstName')} ${formData.get('lastName')}</span>
                </div>
                <div class="review-item">
                    <span class="review-label">Email:</span>
                    <span class="review-value">${formData.get('email')}</span>
                </div>
                <div class="review-item">
                    <span class="review-label">Phone:</span>
                    <span class="review-value">${formData.get('phone') || 'Not provided'}</span>
                </div>
                <div class="review-item">
                    <span class="review-label">Major:</span>
                    <span class="review-value">${formatMajor(formData.get('major'))}</span>
                </div>
                <div class="review-item">
                    <span class="review-label">Graduation Year:</span>
                    <span class="review-value">${formData.get('graduationYear')}</span>
                </div>
                <div class="review-item">
                    <span class="review-label">GPA:</span>
                    <span class="review-value">${formData.get('gpa') || 'Not provided'}</span>
                </div>
            </div>
        `;

        // Team Preferences
        reviewHTML += `
            <div class="review-section">
                <h4>Team Preferences</h4>
                <div class="review-item">
                    <span class="review-label">Primary Team:</span>
                    <span class="review-value">${formatTeamName(formData.get('primaryTeam'))}</span>
                </div>
                <div class="review-item">
                    <span class="review-label">Secondary Teams:</span>
                    <span class="review-value">${formatSecondaryTeams(formData.getAll('secondaryTeams'))}</span>
                </div>
                <div class="review-item">
                    <span class="review-label">Time Commitment:</span>
                    <span class="review-value">${formData.get('availability')}</span>
                </div>
                <div class="review-item">
                    <span class="review-label">Motivation:</span>
                    <span class="review-value">${formData.get('motivation')}</span>
                </div>
            </div>
        `;

        // Experience & Skills
        const skills = formData.getAll('skills');
        const projects = formData.get('projects');
        const motorsportExp = formData.get('motorsportExperience');
        const languages = formData.get('languages');
        const software = formData.get('software');

        reviewHTML += `
            <div class="review-section">
                <h4>Experience & Skills</h4>
                <div class="review-item">
                    <span class="review-label">Technical Skills:</span>
                    <span class="review-value">${formatSkills(skills)}</span>
                </div>
                ${projects ? `
                <div class="review-item">
                    <span class="review-label">Projects:</span>
                    <span class="review-value">${projects}</span>
                </div>
                ` : ''}
                ${motorsportExp ? `
                <div class="review-item">
                    <span class="review-label">Motorsport Experience:</span>
                    <span class="review-value">${motorsportExp}</span>
                </div>
                ` : ''}
                ${languages ? `
                <div class="review-item">
                    <span class="review-label">Programming Languages:</span>
                    <span class="review-value">${languages}</span>
                </div>
                ` : ''}
                ${software ? `
                <div class="review-item">
                    <span class="review-label">Software:</span>
                    <span class="review-value">${software}</span>
                </div>
                ` : ''}
            </div>
        `;

        reviewSummary.innerHTML = reviewHTML;
    }

    function formatMajor(major) {
        const majorMap = {
            'mechanical-engineering': 'Mechanical Engineering',
            'electrical-engineering': 'Electrical Engineering',
            'computer-engineering': 'Computer Engineering',
            'computer-science': 'Computer Science',
            'biomedical-engineering': 'Biomedical Engineering',
            'materials-science': 'Materials Science',
            'physics': 'Physics',
            'mathematics': 'Mathematics',
            'business': 'Business',
            'other': 'Other'
        };
        return majorMap[major] || major;
    }

    function formatTeamName(team) {
        const teamMap = {
            'aerodynamics': 'Aerodynamics',
            'chassis': 'Chassis',
            'drivetrain': 'Drivetrain',
            'electrical': 'Electrical',
            'suspension': 'Suspension',
            'business': 'Business'
        };
        return teamMap[team] || team;
    }

    function formatSecondaryTeams(teams) {
        if (teams.length === 0) return 'None selected';
        return teams.map(team => formatTeamName(team)).join(', ');
    }

    function formatSkills(skills) {
        if (skills.length === 0) return 'None selected';
        
        const skillMap = {
            'cad': 'CAD',
            'programming': 'Programming',
            'circuit-design': 'Circuit Design & PCB Layout',
            'welding': 'Welding & Fabrication',
            'machining': 'CNC Machining',
            '3d-printing': '3D Printing',
            'data-analysis': 'Data Analysis',
            'project-management': 'Project Management',
            'none': 'No prior experience (willing to learn!)'
        };
        
        return skills.map(skill => skillMap[skill] || skill).join(', ');
    }

    function submitForm() {
        if (validateCurrentStep()) {
            // Show loading state
            submitBtn.textContent = 'Submitting...';
            submitBtn.disabled = true;

            // Simulate form submission (replace with actual submission logic)
            setTimeout(() => {
                showSuccessMessage();
            }, 2000);
        }
    }

    function showSuccessMessage() {
        const formContainer = document.querySelector('.form-container');
        formContainer.innerHTML = `
            <div class="success-message" style="text-align: center; padding: 4rem 2rem;">
                <div style="font-size: 4rem; color: var(--primary-accent); margin-bottom: 1rem;">
                    <i class="fas fa-check-circle"></i>
                </div>
                <h2 style="color: var(--text-primary); margin-bottom: 1rem;">Application Submitted!</h2>
                <p style="color: var(--text-secondary); margin-bottom: 2rem; max-width: 500px; margin-left: auto; margin-right: auto;">
                    Thank you for your interest in joining Dallas Formula Racing! We've received your application and will review it carefully.
                </p>
                <div style="background-color: var(--bg-secondary); padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
                    <h4 style="color: var(--primary-accent); margin-bottom: 1rem;">What happens next?</h4>
                    <ul style="text-align: left; max-width: 400px; margin: 0 auto;">
                        <li>Your application will be reviewed by team leadership</li>
                        <li>You'll receive an email within 1-2 weeks</li>
                        <li>Selected candidates will be invited for an interview</li>
                        <li>New members typically join at the start of each semester</li>
                    </ul>
                </div>
                <a href="../index.html" class="btn btn-primary">Return to Home</a>
            </div>
        `;
    }

    // Add smooth scrolling for form navigation
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // Enhanced navigation with scroll
    const originalNextStep = nextStep;
    const originalPrevStep = prevStep;

    function nextStepWithScroll() {
        originalNextStep();
        setTimeout(scrollToTop, 100);
    }

    function prevStepWithScroll() {
        originalPrevStep();
        setTimeout(scrollToTop, 100);
    }

    // Replace original functions
    nextBtn.addEventListener('click', nextStepWithScroll);
    prevBtn.addEventListener('click', prevStepWithScroll);
});
