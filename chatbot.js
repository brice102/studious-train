// ===============================
// 🤖 Chatbot IA basique en JavaScript
// ===============================

// Bouton flottant du chatbot
const chatBtn = document.getElementById('chatBtn');
const chatbot = document.getElementById('chatbot');
const chatHeader = document.getElementById('chat-header');
const chatBody = document.getElementById('chat-body');
const chatInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

// Ouvrir / Fermer le chatbot
chatBtn.addEventListener('click', () => {
  chatbot.style.display = chatbot.style.display === 'flex' ? 'none' : 'flex';
});

// Fermer le chatbot en cliquant sur le titre
chatHeader.addEventListener('click', () => {
  chatbot.style.display = 'none';
});

// Envoi du message
sendBtn.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
  const userMsg = chatInput.value.trim();
  if (userMsg === '') return;

  addMessage("moi", userMsg);
  chatInput.value = '';

  // Réponse automatique de l'IA
  const botResponse = getBotResponse(userMsg.toLowerCase());
  setTimeout(() => {
    addMessage( botResponse);
  }, 500);
}

// Fonction pour afficher les messages
function addMessage(sender, message) {
  const msgDiv = document.createElement('div');
  msgDiv.innerHTML = `<strong>${sender} :</strong> ${message}`;
  chatBody.appendChild(msgDiv);
  chatBody.scrollTop = chatBody.scrollHeight;
}

// Fonction pour simuler l'intelligence de l'IA
function getBotResponse(input) {
  // 🔹 Quelques réponses automatiques
  if (input.includes('bonjour') || input.includes('salut')) {
    return "Bonjour  ! Comment puis-je vous aider aujourd'hui ?";
  } else if (input.includes('voiture')) {
    return "Nous avons plusieurs modèles disponibles 🚗. Cliquez sur la page 'Voitures' pour les découvrir.";
  } else if (input.includes('prix') || input.includes('tarif')) {
    return "Nos prix varient selon le modèle et la durée de location. Souhaitez-vous une voiture économique ou de luxe ?";
  } else if (input.includes('réservation') || input.includes('reserver')) {
    return "Vous pouvez effectuer votre réservation directement sur la page 'Réservation'.";
  } else if (input.includes('contact')) {
    return "Vous pouvez nous contacter via la page 'Contact' ou par téléphone au +237 697 50 87 55 📞.";
  } else if (input.includes('merci')) {
    return "Avec plaisir 😊. Je suis là pour vous aider à tout moment.";
  } else if (input.includes('aide')) {
    return "Je peux vous renseigner sur nos voitures, nos tarifs, ou vous guider pour réserver une voiture.";
  } else {
    return "Désolé 😅, je n’ai pas bien compris. Pouvez-vous reformuler votre question ?";
  }
}
