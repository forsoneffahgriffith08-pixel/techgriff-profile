document.addEventListener("DOMContentLoaded", () => {
  const welcomeSection = document.getElementById("welcomeSection");
  const conversationSection = document.getElementById("conversationSection");
  const conversationMessages = document.getElementById("conversationMessages");
  const messageForm = document.getElementById("messageForm");
  const messageInput = document.getElementById("messageInput");
  const sendButton = document.getElementById("sendButton");
  const suggestionButtons = document.querySelectorAll(".suggestion-btn");

  const knowledge = window.TECH_GRIFF_KNOWLEDGE;

  let isSending = false;
  const conversationHistory = [];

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
    roleLabel.textContent =
      role === "user" ? "You" : "Tech Griff Assistant";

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

  function normalizeText(text) {
    return text
      .toLowerCase()
      .replace(/[^\w\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function containsAny(text, keywords) {
    return keywords.some(keyword => text.includes(keyword));
  }

  function getPortfolioResponse(question) {
    if (!knowledge) {
      return null;
    }

    const text = normalizeText(question);
    const identity = knowledge.identity;
    const journey = knowledge.journey;
    const education = knowledge.education;

    const identityKeywords = [
      "who is tech griff",
      "who is griff",
      "who is gabby",
      "who is gabby griffith",
      "who is griffith",
      "tell me about tech griff",
      "tell me about gabby",
      "tell me about griffith",
      "introduce tech griff",
      "introduce gabby"
    ];

    if (containsAny(text, identityKeywords)) {
      return identity.introduction;
    }

    if (
      containsAny(text, [
        "development journey",
        "technology journey",
        "started developing",
        "how did he start",
        "passion for technology"
      ])
    ) {
      return `${journey.passion} ${journey.development} ${journey.background} ${journey.description}`;
    }

    if (
      containsAny(text, [
        "education",
        "educational background",
        "school",
        "schools",
        "academic background"
      ])
    ) {
      return `His educational background includes ${education.jhs.school}, where he completed JHS in ${education.jhs.completionYear}, and ${education.shs.school}, where he completed SHS in ${education.shs.completionYear}. He is ${education.universityStatus.toLowerCase()}.`;
    }

    if (
      containsAny(text, [
        "project",
        "projects",
        "what has he built",
        "what has he developed"
      ])
    ) {
      return knowledge.projects
        .map(project =>
          `${project.name} (${project.category}): ${project.description} Website: ${project.website}`
        )
        .join("\n\n");
    }

    if (
      containsAny(text, [
        "gabmini",
        "gabmini ai"
      ])
    ) {
      const project = knowledge.projects.find(
        item => item.name === "Gabmini AI"
      );

      return project
        ? `${project.name} is an ${project.category}. ${project.description} Website: ${project.website}`
        : null;
    }

    if (text.includes("griffcalc")) {
      const project = knowledge.projects.find(
        item => item.name === "GriffCalc"
      );

      return project
        ? `${project.name} is a ${project.category}. ${project.description} Website: ${project.website}`
        : null;
    }

    if (
      text.includes("zero trust") ||
      text.includes("zerotrust")
    ) {
      const project = knowledge.projects.find(
        item => item.name === "Zero Trust"
      );

      return project
        ? `${project.name} is a ${project.category}. ${project.description} Its known features include: ${project.knownFeatures.join(", ")}. Website: ${project.website}`
        : null;
    }

    if (
      containsAny(text, [
        "technical skills",
        "skills",
        "programming languages",
        "coding languages",
        "what languages"
      ])
    ) {
      return `His development fields include ${knowledge.developmentFields.join(", ")}. His programming languages and technologies include ${knowledge.programmingLanguages.join(", ")}.`;
    }

    if (
      containsAny(text, [
        "creative interests",
        "creative skills",
        "design interests",
        "ascii",
        "character encoding",
        "graphic design",
        "flyer design"
      ])
    ) {
      return `His creative interests include ${knowledge.creativeInterests.join(", ")}.`;
    }

    if (
      containsAny(text, [
        "development tools",
        "tools",
        "software tools",
        "editors",
        "what does he use"
      ])
    ) {
      return `His development tools include ${knowledge.developmentTools.join(", ")}. He also uses ${knowledge.hostingPlatforms.join(" and ")} for hosting and deployment.`;
    }

    if (
      containsAny(text, [
        "where is he from",
        "which country",
        "nationality"
      ])
    ) {
      return "Gabby Griffith is from Ghana.";
    }

    return null;
  }

  async function getAssistantResponse(userMessage) {
    const portfolioResponse = getPortfolioResponse(userMessage);

    if (portfolioResponse) {
      return portfolioResponse;
    }

    return "I can help you explore the Tech Griff portfolio, projects, development journey, skills and interests. I don't have a verified answer to that particular question yet.";
  }

  async function sendMessage(message) {
    const cleanedMessage = message.trim();

    if (!cleanedMessage || isSending) return;

    showConversation();
    addMessage("user", cleanedMessage);

    conversationHistory.push({
      role: "user",
      content: cleanedMessage
    });

    messageInput.value = "";
    messageInput.style.height = "auto";

    setLoading(true);
    showTypingIndicator();

    try {
      const response = await getAssistantResponse(cleanedMessage);

      removeTypingIndicator();
      addMessage("assistant", response);

      conversationHistory.push({
        role: "assistant",
        content: response
      });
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
