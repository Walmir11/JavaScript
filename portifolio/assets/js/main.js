function updateProfileInfo(profileData) {
    const photo = document.getElementById('profile.photo');
    photo.src = profileData.photo;
    photo.alt = `Foto de ${profileData.name}`;

    const name = document.getElementById('profile.name');
    name.innerText = profileData.name;

    const job = document.getElementById('profile.job');
    job.innerText = profileData.job;

    const location = document.getElementById('profile.location');
    location.innerText = profileData.location;

    const phone = document.getElementById('profile.phone');
    phone.innerText = profileData.phone;
    phone.href = `tel:+55${profileData.phone.replace(/\D/g, '')}`;

    const email = document.getElementById('profile.email');
    email.innerText = profileData.email;
    email.href = `mailto:${profileData.email}`;

    const linkedin = document.getElementById('profile.linkedin');
    if (linkedin && profileData.linkedin) {
        linkedin.href = profileData.linkedin;
        linkedin.innerText = 'linkedin.com/in/walmir-monteiro-neto';
    }

    const github = document.getElementById('profile.github');
    if (github && profileData.github) {
        github.href = profileData.github;
        github.innerText = 'github.com/Walmir11';
    }
}

function updateSoftSkills(profileData) {
    const softSkills = document.getElementById('profile.skills.softSkills');
    softSkills.innerHTML = profileData.skills.softSkills
        .map((skill) => `<li>${skill}</li>`)
        .join('');
}

function updateHardSkills(profileData) {
    const hardSkills = document.getElementById('profile.skills.hardSkills');
    hardSkills.innerHTML = profileData.skills.hardSkills
        .map(
            (skill) => `
            <li>
                <img src="${skill.logo}" alt="${skill.name}" title="${skill.name}">
                <span>${skill.name}</span>
            </li>`
        )
        .join('');
}

function updateLanguages(profileData) {
    const languages = document.getElementById('profile.languages');
    languages.innerHTML = profileData.languages
        .map((language) => `<li>${language}</li>`)
        .join('');
}

function updatePortfolio(profileData) {
    const portfolio = document.getElementById('profile.portfolio');
    portfolio.innerHTML = profileData.portfolio
        .map((project) => {
            const titleClasses = [
                'title',
                project.github ? 'github' : '',
                project.inpi ? 'inpi' : ''
            ]
                .filter(Boolean)
                .join(' ');

            return `
                <li>
                    <h3 class="${titleClasses}">${project.name}</h3>
                    ${project.description ? `<p class="description">${project.description}</p>` : ''}
                    <a href="${project.url}" target="_blank" rel="noopener noreferrer">${project.url}</a>
                </li>
            `;
        })
        .join('');
}

function updateProfessionalExperience(profileData) {
    const professionalExperience = document.getElementById('profile.professionalExperience');
    professionalExperience.innerHTML = profileData.professionalExperience
        .map(
            (experience) => `
            <li>
                <h3 class="title">${experience.name}</h3>
                <p class="period">${experience.period}</p>
                <p class="description">${experience.description}</p>
            </li>`
        )
        .join('');
}

function updateEducation(profileData) {
    const education = document.getElementById('profile.education');
    if (!education || !profileData.education) return;

    education.innerHTML = profileData.education
        .map(
            (item) => `
            <li>
                <h3 class="title">${item.name}</h3>
                <p class="period">${item.period}</p>
                <p class="description">${item.description}</p>
            </li>`
        )
        .join('');
}

(async () => {
    const profileData = await fetchProfileData();
    updateProfileInfo(profileData);
    updateSoftSkills(profileData);
    updateHardSkills(profileData);
    updateLanguages(profileData);
    updatePortfolio(profileData);
    updateProfessionalExperience(profileData);
    updateEducation(profileData);
})();
