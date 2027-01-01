document.addEventListener("DOMContentLoaded", () => {
  const welcomeSection = document.getElementById("welcomeSection");
  const conversationSection = document.getElementById("conversationSection");
  const conversationMessages = document.getElementById("conversationMessages");
  const messageForm = document.getElementById("messageForm");
  const messageInput = document.getElementById("messageInput");
  const sendButton = document.getElementById("sendButton");
  const suggestionButtons = document.querySelectorAll(".suggestion-btn");

  let isSending = false;

  function showConversation() {
    welcomeSection.hidden = true;
    conversationSection.hidden = false;
  }

  function scrollToLatestMessage() {
    conversationMessages.scrollTop = conversationMessages.scrollHeight;
  }

  function addMessage(role, content) {
    const message = document.createElement("div");
    message.className = `message ${role}-message`;

    const roleLabel = document.createElement("span");
    roleLabel.className = "message-role";
    roleLabel.textContent = role === "user" ? "You" : "Tech Griff Assistant";

    const messageContent = document.createElement("div");
    messageContent.textContent = content;

    message.appendChild(roleLabel);
    message.appendChild(messageContent);

    conversationMessages.appendChild(message);
    scrollToLatestMessage();
  }

  function setLoading(loading) {
    isSending = loading;
    sendButton.disabled = loading;
    sendButton.innerHTML = loading ? "<span>...</span>" : "<span>➤</span>";
  }

  function showTypingIndicator() {
    const typing = document.createElement("div");
    typing.className = "message assistant-message";
    typing.id = "typingIndicator";

    const label = document.createElement("span");
    label.className = "message-role";
    label.textContent = "Tech Griff Assistant";

    const text = document.createElement("div");
    text.textContent = "Thinking...";

    typing.appendChild(label);
    typing.appendChild(text);
    conversationMessages.appendChild(typing);

    scrollToLatestMessage();
  }

  function removeTypingIndicator() {
    const typing = document.getElementById("typingIndicator");

    if (typing) {
      typing.remove();
    }
  }

  async function getAssistantResponse(userMessage) {
    /*
      AI API integration will be added here.
      Do not place API keys in this frontend file.
    */

    return "Thanks for your question! Tech Griff Assistant's AI connection is not configured yet.";
  }

  async function sendMessage(message) {
    const cleanedMessage = message.trim();

    if (!cleanedMessage || isSending) return;

    showConversation();

    addMessage("user", cleanedMessage);

    messageInput.value = "";
    messageInput.style.height = "auto";

    setLoading(true);
    showTypingIndicator();

    try {
      const response = await getAssistantResponse(cleanedMessage);

      removeTypingIndicator();
      addMessage("assistant", response);
    } catch (error) {
      removeTypingIndicator();

      addMessage(
        "assistant",
        "Sorry, something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
      messageInput.focus();
    }
  }

  messageForm.addEventListener("submit", event => {
    event.preventDefault();

    if (isSending) return;

    sendMessage(messageInput.value);
  });

  suggestionButtons.forEach(button => {
    button.addEventListener("click", () => {
      const question = button.dataset.question;

      if (question) {
        sendMessage(question);
      }
    });
  });

  messageInput.addEventListener("input", () => {
    messageInput.style.height = "auto";
    messageInput.style.height =
      Math.min(messageInput.scrollHeight, 120) + "px";
  });

  messageInput.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();

      if (messageForm.requestSubmit) {
        messageForm.requestSubmit();
      } else {
        sendMessage(messageInput.value);
      }
    }
  });
});
