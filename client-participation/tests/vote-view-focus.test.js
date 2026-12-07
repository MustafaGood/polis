const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "../js/views/vote-view.js"), "utf8");

function createView() {
  const focusedSelectors = [];
  const steps = [];
  const model = {
    get: () => undefined,
    clear: () => {},
    set: () => {}
  };
  const jquery = (selector) => ({
    blur: () => {},
    focus: () => focusedSelectors.push(selector),
    prop: () => false,
    show: () => {},
    trigger: (eventName) => {
      if (eventName === "focus") {
        focusedSelectors.push(selector);
        steps.push(`focus:${selector}`);
      }
    }
  });
  jquery.Deferred = () => ({
    then: () => {},
    resolve: () => {}
  });

  const modules = {
    "../eventBus": { exitConv: "exit", interacted: "interacted", vote: "vote", on: () => {}, off: () => {}, trigger: () => {} },
    handlebones: {
      ModelView: {
        prototype: { initialize: function (options) { this.model = options.model; } },
        extend: (view) => view
      }
    },
    "../util/postMessageUtils": { postVoteEvent: () => {} },
    "../util/preloadHelper": {},
    "../templates/vote-view.handlebars": {},
    "../util/utils": {
      isIos: () => false,
      isDemoMode: () => false,
      isHidden: () => false,
      matchesUiLang: () => true
    },
    "../strings": {},
    jquery,
    lodash: { extend: Object.assign }
  };
  const module = { exports: {} };

  vm.runInNewContext(source, {
    module,
    require: (name) => {
      if (!Object.hasOwn(modules, name)) {
        throw new Error(`Unexpected dependency: ${name}`);
      }
      return modules[name];
    },
    $: jquery,
    setTimeout: () => {}
  });

  const view = Object.assign({}, module.exports, {
    $: jquery,
    $el: { children: () => ({ children: () => ({ animate: () => {} }) }) },
    listenTo: () => {},
    render: () => steps.push("render"),
    trigger: () => {},
    animateOut: () => {}
  });
  const votesByMe = { on: () => {}, size: () => 0 };
  const nextCommentPromise = { then: () => {} };
  const serverClient = {
    addToVotesByMe: () => {},
    agree: () => ({
      then: (onSuccess) => onSuccess({ nextComment: { translations: [] } })
    })
  };

  view.initialize({
    model,
    serverClient,
    votesByMe,
    conversationModel: {},
    is_public: false,
    conversation_id: "test",
    pid: 1,
    isSubscribed: () => false,
    firstCommentPromise: nextCommentPromise
  });

  return { view, focusedSelectors, steps };
}

test("keyboard voting restores focus to the same reaction button after rendering the next statement", () => {
  const result = createView();
  result.view.participantAgreed({
    currentTarget: { id: "agreeButton" },
    originalEvent: { detail: 0 }
  });
  assert.ok(result.focusedSelectors.includes("#agreeButton"));
  assert.ok(result.steps.indexOf("focus:#agreeButton") > result.steps.indexOf("render"));
});

test("pointer voting does not move focus after rendering the next statement", () => {
  const result = createView();
  result.view.participantAgreed({
    currentTarget: { id: "agreeButton" },
    originalEvent: { detail: 1 }
  });
  assert.deepEqual(result.focusedSelectors, []);
});
