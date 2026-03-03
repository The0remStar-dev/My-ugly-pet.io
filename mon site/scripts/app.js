// Smash or Pass logic for My Ugly Pet
// vanilla JavaScript, no frameworks

// Mocked list of ugly animals (minimum 10 objects)
const animals = [
    { id: 1, name: 'Snarly Beetle', image: 'photos/img1.jpg', ugliness: 92, charisma: 12, specialPower: ' Emits a foul odor' },
    { id: 2, name: 'Grumpy Toad',   image: 'photos/img2.jpg', ugliness: 78, charisma: 30, specialPower: ' Jumps unpredictably' },
    { id: 3, name: 'Muddy Chick',   image: 'photos/img3.jpg', ugliness: 65, charisma: 45, specialPower: ' Camouflage in poop' },
    { id: 4, name: 'Scaly Fang',    image: 'photos/img4.jpg', ugliness: 88, charisma: 20, specialPower: ' Bites without warning' },
    { id: 5, name: 'Moldy Pigeon',  image: 'photos/img5.jpg', ugliness: 95, charisma: 10, specialPower: ' Spreads disease' },
    { id: 6, name: 'Slimy Slug',    image: 'photos/img6.jpg', ugliness: 81, charisma: 22, specialPower: ' Leaves sticky trail' },
    { id: 7, name: 'Fuzzy Bat',     image: 'photos/img7.jpg', ugliness: 54, charisma: 50, specialPower: ' Echo-locates loudly' },
    { id: 8, name: 'Gravel Worm',   image: 'photos/img8.jpg', ugliness: 99, charisma: 5,  specialPower: ' Eats rocks' },
    { id: 9, name: 'Sour Rat',      image: 'photos/img9.jpg', ugliness: 83, charisma: 18, specialPower: ' Squeaks incessantly' },
    { id:10, name: 'Dingy Duck',    image: 'photos/img10.jpg', ugliness: 70, charisma: 40, specialPower: ' Quacks at 3am' }
];

// counters and storage
let adoptedCount = 0;
let rejectedCount = 0;
const adoptedAnimals = [];
let currentAnimal = null;

// utility
function getRandomAnimal() {
    const i = Math.floor(Math.random() * animals.length);
    return animals[i];
}

function updateCounters() {
    const total = adoptedCount + rejectedCount;
    const rate = total > 0 ? Math.round((adoptedCount / total) * 100) : 0;
    document.getElementById('adoptedCount').textContent = adoptedCount;
    document.getElementById('rejectedCount').textContent = rejectedCount;
    document.getElementById('adoptionRate').textContent = rate + '%';
}

function showAnimal(animal) {
    const card = document.getElementById('animalCard');
    // fade out existing
    card.classList.add('fade-out');

    setTimeout(() => {
        // change content
        document.getElementById('animalImage').src = animal.image;
        document.getElementById('animalImage').alt = animal.name;
        document.getElementById('animalName').textContent = animal.name;
        document.getElementById('ugliness').textContent = animal.ugliness;
        document.getElementById('charisma').textContent = animal.charisma;
        document.getElementById('specialPower').textContent = animal.specialPower;

        // apply shake if very ugly
        if (animal.ugliness > 90) {
            card.classList.add('shake');
            setTimeout(() => card.classList.remove('shake'), 500);
        }

        // fade back in
        card.classList.remove('fade-out');
        card.classList.add('fade-in');
        setTimeout(() => card.classList.remove('fade-in'), 500);
    }, 300);

    currentAnimal = animal;
}

function nextAnimal() {
    const animal = getRandomAnimal();
    showAnimal(animal);
}

function handleAdopt() {
    if (!currentAnimal) return;
    adoptedCount += 1;
    adoptedAnimals.push(currentAnimal);
    updateCounters();
    nextAnimal();
}

function handlePass() {
    if (!currentAnimal) return;
    rejectedCount += 1;
    updateCounters();
    nextAnimal();
}

// wire events once DOM loaded
window.addEventListener('DOMContentLoaded', () => {
    document.getElementById('adoptBtn').addEventListener('click', handleAdopt);
    document.getElementById('passBtn').addEventListener('click', handlePass);
    nextAnimal();
});
