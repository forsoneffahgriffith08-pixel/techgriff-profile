document.addEventListener("DOMContentLoaded", () => {
  const welcomeSection = document.getElementById("welcomeSection");
  const conversationSection = document.getElementById("conversationSection");
  const conversationMessages = document.getElementById("conversationMessages");
  const messageForm = document.getElementById("messageForm");
  const messageInput = document.getElementById("messageInput");
  const sendButton = document.getElementById("sendButton");
  const suggestionButtons = document.querySelectorAll(".suggestion-btn");

  const API_URL = "https://tech-griff-assistant.forsoneffahgriffith08.workers.dev";

  let isSending = false;
  const conversationHistory = [];

  if (window.marked) {
    marked.setOptions({
      gfm: true,
      breaks: true
    });
  }

  function showConversation() {
    welcomeSection.hidden = true;
    conversationSection.hidden = false;
  }

  function scrollToLatestMessage() {
    conversationMessages.scrollTop = conversationMessages.scrollHeight;
  }

  function renderMarkdown(content) {
    if (!window.marked || !window.DOMPurify) {
      return null;
    }

    const rawHTML = marked.parse(content);

    const safeHTML = DOMPurify.sanitize(rawHTML, {
      USE_PROFILES: {
        html: true
      }
    });

    return safeHTML;
  }

  function addMessage(role, content) {
    const message = document.createElement("div");
    message.className = `message ${role}-message`;

    const roleLabel = document.createElement("span");
    roleLabel.className = "message-role";
    roleLabel.textContent =
      role === "user" ? "You" : "Tech Griff Assistant";

    const messageContent = document.createElement("div");
    messageContent.className = "message-content";

    if (role === "assistant") {
      const formattedContent = renderMarkdown(content);

      if (formattedContent !== null) {
        messageContent.innerHTML = formattedContent;

        messageContent.querySelectorAll("a").forEach(link => {
          const url = link.getAttribute("href");

          if (!url || !/^https?:\/\//i.test(url)) {
            link.removeAttribute("href");
            return;
          }

          link.target = "_blank";
          link.rel = "noopener noreferrer";
        });
      } else {
        messageContent.textContent = content;
      }
    } else {
      messageContent.textContent = content;
    }

    message.appendChild(roleLabel);
    message.appendChild(messageContent);

    conversationMessages.appendChild(message);
    scrollToLatestMessage();
  }

  function setLoading(loading) {
    isSending = loading;
    sendButton.disabled = loading;
    sendButton.innerHTML = loading
      ? "<span>...</span>"
      : "<span>➤</span>";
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

  async function getAssistantResponse(userMessage, history) {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: userMessage,
        history: history
      })
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        data.error || "The AI service could not process your request."
      );
    }

    if (
      typeof data.reply !== "string" ||
      !data.reply.trim()
    ) {
      throw new Error("The AI returned an invalid response.");
    }

    return data.reply.trim();
  }

  async function sendMessage(message) {
    const cleanedMessage = message.trim();

    if (!cleanedMessage || isSending) return;

    showConversation();
    addMessage("user", cleanedMessage);

    const previousHistory = conversationHistory.slice(-10);

    conversationHistory.push({
      role: "user",
      content: cleanedMessage
    });

    messageInput.value = "";
    messageInput.style.height = "auto";

    setLoading(true);
    showTypingIndicator();

    try {
      const reply = await getAssistantResponse(
        cleanedMessage,
        previousHistory
      );

      removeTypingIndicator();
      addMessage("assistant", reply);

      conversationHistory.push({
        role: "assistant",
        content: reply
      });

    } catch (error) {
      removeTypingIndicator();

      addMessage(
        "assistant",
        error.message ||
        "Sorry, something went wrong. Please try again."
      );

    } finally {
      setLoading(false);
      messageInput.focus();
    }
  }

  messageForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!isSending) {
      sendMessage(messageInput.value);
    }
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
