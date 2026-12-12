"use strict";

const STATES = Object.freeze({
  IDLE: "idle",
  LOADING: "loading",
  SUCCESS: "success",
  ERROR: "error",
  DISABLED: "disabled",
});

const OUTCOMES = Object.freeze({
  SUCCESS: "success",
  ERROR: "error",
});

const TIMING = Object.freeze({
  SIMULATED_REQUEST: 1400,
  SUCCESS_VISIBLE: 1800,
  ERROR_VISIBLE: 2800,
});

const elements = Object.freeze({
  demo: document.querySelector("#button-demo"),
  smartButton: document.querySelector("#smart-button"),
  buttonLabel: document.querySelector("#button-label"),
  statusMessage: document.querySelector("#status-message"),
  forceSuccess: document.querySelector("#force-success"),
  forceError: document.querySelector("#force-error"),
  toggleDisabled: document.querySelector(
    "#toggle-disabled"
  ),
});

const requiredElements = Object.entries(
  elements
).filter(([, element]) => element === null);

if (requiredElements.length > 0) {
  const missingElements = requiredElements
    .map(([name]) => name)
    .join(", ");

  throw new Error(
    `Elementos obrigatórios ausentes: ${missingElements}`
  );
}

let currentState = STATES.IDLE;
let activeOperationId = 0;

const activeTimers = new Set();

const stateContent = Object.freeze({
  [STATES.IDLE]: {
    label: "Enviar mensagem",
    status: "Pronto para enviar.",
  },

  [STATES.LOADING]: {
    label: "Enviando...",
    status: "Enviando mensagem. Aguarde.",
  },

  [STATES.SUCCESS]: {
    label: "Mensagem enviada",
    status: "Mensagem enviada com sucesso.",
  },

  [STATES.ERROR]: {
    label: "Tentar novamente",
    status:
      "Não foi possível enviar a mensagem. Tente novamente.",
  },

  [STATES.DISABLED]: {
    label: "Demonstração desativada",
    status: "A demonstração está desativada.",
  },
});

function schedule(callback, delay) {
  const timerId = window.setTimeout(() => {
    activeTimers.delete(timerId);
    callback();
  }, delay);

  activeTimers.add(timerId);

  return timerId;
}

function clearScheduledTasks() {
  activeTimers.forEach((timerId) => {
    window.clearTimeout(timerId);
  });

  activeTimers.clear();
}

function isOperationActive(operationId) {
  return operationId === activeOperationId;
}

function isValidState(state) {
  return Object.values(STATES).includes(state);
}

function isValidOutcome(outcome) {
  return Object.values(OUTCOMES).includes(
    outcome
  );
}

function updateControlAvailability(state) {
  const isLoading = state === STATES.LOADING;
  const isDisabled = state === STATES.DISABLED;

  elements.smartButton.disabled =
    isLoading || isDisabled;

  elements.forceSuccess.disabled =
    isLoading || isDisabled;

  elements.forceError.disabled =
    isLoading || isDisabled;

  elements.toggleDisabled.disabled = isLoading;

  elements.toggleDisabled.setAttribute(
    "aria-pressed",
    String(isDisabled)
  );

  elements.toggleDisabled.textContent = isDisabled
    ? "Ativar demonstração"
    : "Desativar demonstração";
}

function transitionTo(state) {
  if (!isValidState(state)) {
    throw new Error(`Estado inválido: ${state}`);
  }

  currentState = state;

  const content = stateContent[state];
  const isLoading = state === STATES.LOADING;

  elements.demo.dataset.state = state;

  elements.demo.setAttribute(
    "aria-busy",
    String(isLoading)
  );

  elements.smartButton.setAttribute(
    "aria-busy",
    String(isLoading)
  );

  elements.buttonLabel.textContent =
    content.label;

  elements.statusMessage.textContent =
    content.status;

  updateControlAvailability(state);
}

function resetToIdle(operationId) {
  if (!isOperationActive(operationId)) {
    return;
  }

  transitionTo(STATES.IDLE);
}

function completeOperation(
  outcome,
  operationId
) {
  if (
    !isOperationActive(operationId) ||
    currentState !== STATES.LOADING
  ) {
    return;
  }

  if (outcome === OUTCOMES.SUCCESS) {
    transitionTo(STATES.SUCCESS);

    schedule(() => {
      resetToIdle(operationId);
    }, TIMING.SUCCESS_VISIBLE);

    return;
  }

  transitionTo(STATES.ERROR);

  schedule(() => {
    resetToIdle(operationId);
  }, TIMING.ERROR_VISIBLE);
}

function startOperation(outcome) {
  if (
    currentState === STATES.LOADING ||
    currentState === STATES.DISABLED
  ) {
    return;
  }

  if (!isValidOutcome(outcome)) {
    throw new Error(
      `Resultado inválido: ${outcome}`
    );
  }

  clearScheduledTasks();

  activeOperationId += 1;

  const operationId = activeOperationId;

  transitionTo(STATES.LOADING);

  schedule(() => {
    completeOperation(
      outcome,
      operationId
    );
  }, TIMING.SIMULATED_REQUEST);
}

function setDemoDisabled(shouldDisable) {
  if (currentState === STATES.LOADING) {
    return;
  }

  clearScheduledTasks();

  activeOperationId += 1;

  transitionTo(
    shouldDisable
      ? STATES.DISABLED
      : STATES.IDLE
  );
}

function handlePrimaryAction() {
  startOperation(OUTCOMES.SUCCESS);
}

function handleForcedSuccess() {
  startOperation(OUTCOMES.SUCCESS);
}

function handleForcedError() {
  startOperation(OUTCOMES.ERROR);
}

function handleDisabledToggle() {
  const shouldDisable =
    currentState !== STATES.DISABLED;

  setDemoDisabled(shouldDisable);
}

elements.smartButton.addEventListener(
  "click",
  handlePrimaryAction
);

elements.forceSuccess.addEventListener(
  "click",
  handleForcedSuccess
);

elements.forceError.addEventListener(
  "click",
  handleForcedError
);

elements.toggleDisabled.addEventListener(
  "click",
  handleDisabledToggle
);

window.addEventListener("pagehide", () => {
  clearScheduledTasks();
  activeOperationId += 1;
});

transitionTo(STATES.IDLE);