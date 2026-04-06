import './style.css'

const API_URL = 'http://127.0.0.1:8000/plan';

const generateBtn = document.getElementById('generateBtn');
const reminderBtn = document.getElementById('reminderBtn');
const subjectsInput = document.getElementById('subjects');
const hoursInput = document.getElementById('hours');
const resultCard = document.getElementById('resultCard');
const planOutput = document.getElementById('planOutput');
const reminderMessage = document.getElementById('reminderMessage');

generateBtn.addEventListener('click', async () => {
  const subjects = subjectsInput.value.trim();
  const totalHours = hoursInput.value.trim();

  if (!subjects || !totalHours) {
    alert('Please fill in all fields');
    return;
  }

  const subjectsArray = subjects.split(',').map(s => s.trim()).filter(s => s);

  if (subjectsArray.length === 0) {
    alert('Please enter at least one subject');
    return;
  }

  if (totalHours <= 0) {
    alert('Please enter a valid number of hours');
    return;
  }

  showLoading(true);
  resultCard.style.display = 'none';
  reminderMessage.style.display = 'none';

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        subjects: subjectsArray,
        total_hours: parseInt(totalHours)
      })
    });

    console.log('Response status:', response.status);
    console.log('Response ok:', response.ok);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Error response:', errorText);
      throw new Error('Failed to generate plan');
    }

    const data = await response.json();
    console.log('Response data:', data);
    displayPlan(data);
    resultCard.style.display = 'block';
  } catch (error) {
    console.error('Error:', error);
    alert('Error generating plan. Please make sure the API server is running on http://127.0.0.1:8000');
  } finally {
    showLoading(false);
  }
});

reminderBtn.addEventListener('click', () => {
  reminderMessage.style.display = 'block';

  setTimeout(() => {
    reminderMessage.style.display = 'none';
  }, 3000);
});

function displayPlan(data) {
  console.log('displayPlan called with:', data);
  planOutput.innerHTML = '';

  if (!data.plan) {
    console.error('No plan in data:', data);
    return;
  }

  for (const [subject, hours] of Object.entries(data.plan)) {
    const planItem = document.createElement('div');
    planItem.className = 'plan-item';
    planItem.innerHTML = `
      <span class="subject-name">${subject}</span>
      <span class="subject-hours">${hours} hours</span>
    `;
    planOutput.appendChild(planItem);
  }
  console.log('Plan displayed successfully');
}

function showLoading(isLoading) {
  const btnText = generateBtn.querySelector('.btn-text');
  const loader = generateBtn.querySelector('.loader');

  if (isLoading) {
    btnText.style.display = 'none';
    loader.style.display = 'inline';
    generateBtn.disabled = true;
  } else {
    btnText.style.display = 'inline';
    loader.style.display = 'none';
    generateBtn.disabled = false;
  }
}
