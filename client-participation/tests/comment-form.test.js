const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "../js/views/comment-form.js"), "utf8");
const template = fs.readFileSync(path.join(__dirname, "../js/templates/comment-form.handlebars"), "utf8");
const constants = require("../js/util/constants");

function createView(initialText) {
  const attributes = { "aria-describedby": "comment_form_instructions" };
  const messages = [];
  const values = { "#comment_form_textarea": initialText };
  const texts = {};

  function selection(selector) {
    return {
      length: selector === "#comment_form_textarea" ? 1 : 0,
      attr(name, value) {
        if (value === undefined) {
          return attributes[name];
        }
        attributes[name] = value;
        return this;
      },
      removeAttr(name) {
        delete attributes[name];
        return this;
      },
      val(value) {
        if (value === undefined) {
          if (selector && typeof selector === "object" && "value" in selector) {
            return selector.value;
          }
          return values[selector] || "";
        }
        values[selector] = value;
        return this;
      },
      text(value) {
        if (value === undefined) {
          return texts[selector] || "";
        }
        texts[selector] = value;
        return this;
      },
      show() {
        return this;
      },
      hide() {
        return this;
      }
    };
  }

  function jquery(selector) {
    return selection(selector);
  }

  const modules = {
    autosize: {},
    "../util/constants": constants,
    "../stores/currentUser": {},
    "../templates/comment-form.handlebars": {},
    "../util/display": {},
    "../eventBus": { trigger: () => {} },
    handlebones: { ModelView: { extend: (view) => view } },
    "../util/metrics": { add: () => {} },
    "../views/profilePicView": {},
    "../util/serialize": (_, callback) => callback({ txt: initialText }),
    "../strings": {
      commentTooLongByChars: "Too long by {{CHARACTERS_COUNT}} characters."
    },
    "../util/utils": { getXid: () => undefined },
    jquery,
    lodash: { isUndefined: (value) => value === undefined }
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
    $: jquery
  });

  const submitted = [];
  const view = {
    buttonActive: true,
    $: selection,
    setCommentFieldError: module.exports.setCommentFieldError,
    submitComment: module.exports.submitComment,
    textChange: module.exports.textChange,
    maybeShowBasicTip: module.exports.maybeShowBasicTip,
    chooseBasicTip: module.exports.chooseBasicTip,
    updateCharLimitExceededMessage: module.exports.updateCharLimitExceededMessage,
    updateOneIdeaPerCommentMessage: module.exports.updateOneIdeaPerCommentMessage,
    updateCommentNotQuestionAlert: module.exports.updateCommentNotQuestionAlert,
    hideMessage: () => {},
    hideFormControls: () => {},
    showMessage: (id) => messages.push(id),
    participantCommented: (attrs) => {
      submitted.push(attrs.txt);
      return {
        then: (onSuccess) => {
          onSuccess();
          return { always: (callback) => callback() };
        }
      };
    }
  };

  return { view, attributes, messages, submitted, jquery };
}

function submit(text) {
  const result = createView(text);
  result.view.submitComment.call(result.view);
  return result;
}

test("comment question tip is exposed as a single alert", () => {
  const alert = template.match(/<p\s+id="commentNotQuestionAlert"[\s\S]*?<\/p>/);
  assert.ok(alert);
  assert.equal((alert[0].match(/role="alert"/g) || []).length, 1);
  assert.doesNotMatch(alert[0], /aria-hidden|aria-invalid/);
});

test("blank and whitespace-only comments show the inline empty error", () => {
  for (const text of ["", "   ", "\n\t "]) {
    const result = submit(text);
    assert.ok(result.messages.includes("#comment_send_failed_empty_message"));
    assert.equal(result.attributes["aria-invalid"], "true");
    assert.match(result.attributes["aria-describedby"], /comment_form_instructions/);
    assert.match(result.attributes["aria-describedby"], /comment_send_failed_empty_message/);
    assert.deepEqual(result.submitted, []);
  }
});

test("comments above the shared limit show the inline length error", () => {
  const result = submit("a".repeat(constants.CHARACTER_LIMIT + 1));
  assert.ok(result.messages.includes("#comment_send_failed_too_long_message"));
  assert.equal(result.attributes["aria-invalid"], "true");
  assert.match(result.attributes["aria-describedby"], /comment_send_failed_too_long_message/);
  assert.deepEqual(result.submitted, []);
});

test("valid comments submit and announce a confirmation", () => {
  const result = submit("A valid test comment.");
  assert.deepEqual(result.submitted, ["A valid test comment."]);
  assert.ok(result.messages.includes("#comment_sent_message"));
  assert.equal(result.attributes["aria-invalid"], undefined);
  assert.equal(result.attributes["aria-describedby"], "comment_form_instructions");
});

test("typing within the limit clears validation state", () => {
  const result = createView("A valid comment.");
  result.view.setCommentFieldError.call(result.view, "comment_send_failed_empty_message");
  result.view.textChange.call(result.view, { target: { value: "A valid comment." } });
  assert.equal(result.attributes["aria-invalid"], undefined);
  assert.equal(result.attributes["aria-describedby"], "comment_form_instructions");
});

test("typing past the limit links the visible counter as the field error", () => {
  const text = "a".repeat(constants.CHARACTER_LIMIT + 1);
  const result = createView(text);
  result.view.textChange.call(result.view, { target: { value: text } });
  assert.equal(result.attributes["aria-invalid"], "true");
  assert.match(result.attributes["aria-describedby"], /commentCharCountExceeded/);
});
