// @decompiled-from Shashank.flow sha256:85612fc95b66b8039f9292d287c914f71003ed1463ecfc62743bf0670e7e4c94 scripts=function fetch
import { flow, hitl, js, manual, out, script, types, type FlowVars } from "@uipath/maestro-builder-sdk";

const humanInTheLoopV1_7Definition = {
  "nodeType": "uipath.human-in-the-loop",
  "version": "1.7",
  "category": "human-task",
  "description": "Pause the process and wait for human task completion",
  "tags": [
    "human-task",
    "hitl",
    "human-in-the-loop",
    "approval"
  ],
  "sortOrder": 50,
  "display": {
    "label": "Human Task — Quick Form / App",
    "icon": "users",
    "shape": "square"
  },
  "handleConfiguration": [
    {
      "position": "left",
      "handles": [
        {
          "id": "input",
          "type": "target",
          "handleType": "input"
        }
      ],
      "visible": true
    },
    {
      "position": "right",
      "handles": [
        {
          "id": "outcome-completed",
          "label": "Completed",
          "type": "source",
          "handleType": "output",
          "showButton": true,
          "constraints": {
            "forbiddenTargetCategories": [
              "trigger"
            ]
          }
        }
      ],
      "visible": true
    }
  ],
  "model": {
    "type": "bpmn:UserTask",
    "serviceType": "Actions.HITL"
  },
  "inputDefaults": {
    "type": "quick",
    "schema": {
      "fields": [],
      "outcomes": [
        {
          "id": "submit",
          "name": "Submit",
          "type": "string",
          "isPrimary": true,
          "action": "Continue"
        }
      ]
    },
    "recipient": {
      "channels": [
        "Email",
        "ActionCenter"
      ],
      "connections": {},
      "assignee": {
        "type": "user"
      }
    }
  },
  "outputDefinition": {
    "output": {
      "type": "object",
      "description": "Task result data",
      "source": "=result",
      "var": "output"
    },
    "status": {
      "type": "string",
      "description": "Task completion status (completed, cancelled, timeout)",
      "source": "=result.Action",
      "var": "status"
    },
    "error": {
      "type": "object",
      "description": "Error information if the node fails",
      "source": "=Error",
      "var": "error",
      "schema": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "type": "object",
        "required": [
          "code",
          "message",
          "detail",
          "category",
          "status"
        ],
        "properties": {
          "code": {
            "type": "string",
            "description": "Error code as a string"
          },
          "message": {
            "type": "string",
            "description": "High-level error message"
          },
          "detail": {
            "type": "string",
            "description": "Detailed error description"
          },
          "category": {
            "type": "string",
            "description": "Error category"
          },
          "status": {
            "type": "integer",
            "description": "HTTP status code"
          }
        },
        "additionalProperties": false
      }
    }
  },
  "form": {
    "id": "hitl-properties",
    "title": "Human task configuration",
    "sections": [
      {
        "id": "task-type",
        "title": "Task Type",
        "collapsible": false,
        "defaultExpanded": true,
        "fields": [
          {
            "name": "inputs.type",
            "type": "select",
            "label": "Type",
            "options": [
              {
                "label": "Quick Form",
                "value": "quick"
              },
              {
                "label": "Custom App",
                "value": "custom"
              }
            ]
          }
        ]
      },
      {
        "id": "assignment",
        "title": "Assignment criteria",
        "collapsible": false,
        "defaultExpanded": true,
        "fields": [
          {
            "name": "inputs.recipient",
            "type": "custom",
            "component": "hitl-assignee-selector",
            "label": "",
            "description": ""
          }
        ]
      },
      {
        "id": "schema",
        "title": "Schema",
        "collapsible": true,
        "defaultExpanded": false,
        "fields": [
          {
            "name": "inputs.schema",
            "type": "custom",
            "component": "hitl-schema-editor",
            "label": "Task Schema",
            "description": "Define the input and output parameters for this task"
          }
        ]
      },
      {
        "id": "delivery",
        "title": "Delivery channels",
        "collapsible": false,
        "defaultExpanded": true,
        "fields": [
          {
            "name": "inputs.recipient",
            "type": "custom",
            "component": "hitl-channel-selector",
            "label": "Delivery Channels",
            "description": "Select where the task should be sent"
          }
        ]
      },
      {
        "id": "additional-properties",
        "title": "Additional properties",
        "collapsible": true,
        "defaultExpanded": true,
        "fields": [
          {
            "name": "inputs.title",
            "type": "text",
            "label": "Task title"
          },
          {
            "name": "inputs.priority",
            "type": "select",
            "label": "Priority",
            "options": [
              {
                "label": "Low",
                "value": "Low"
              },
              {
                "label": "Medium",
                "value": "Medium"
              },
              {
                "label": "High",
                "value": "High"
              }
            ]
          },
          {
            "name": "inputs.labels",
            "type": "text",
            "label": "Labels",
            "placeholder": "Comma-separated (e.g. finance,approval)"
          },
          {
            "name": "inputs.memorySpace",
            "type": "custom",
            "component": "hitl-memory-space-picker",
            "label": "Memory space",
            "description": "Attach a memory space so this task's inputs and outputs are written to it"
          }
        ]
      },
      {
        "id": "app",
        "title": "Custom Approval App",
        "collapsible": true,
        "defaultExpanded": true,
        "fields": [
          {
            "name": "inputs.app",
            "type": "custom",
            "component": "hitl-app-picker",
            "label": "Action App",
            "description": "Select the coded action app for this task"
          },
          {
            "name": "inputs.appInputBindings",
            "type": "custom",
            "component": "hitl-app-inputs",
            "label": "Inputs",
            "description": "Map app inputs to expressions/variables"
          }
        ]
      }
    ]
  },
  "runtimeConstraints": {
    "exclude": [
      "api-function"
    ]
  }
};

export default flow("c2e9488e-ff16-4e5a-9dd3-29af6fdaa546")
  .schemaVersion("1.9")
  .name("Shashank")
  .definitions([humanInTheLoopV1_7Definition])
  .openTails()
  .trigger(manual(), { version: "1.0" })
  .input({ feedbackText: types.string })
  .output({ reviewCsv: types.string, reviewStatus: types.string, groupCount: types.number, commentCount: types.number })
  .step("groupFeedback", script(script_groupFeedback, { returns: "object" }), { version: "1.1" })
  .stepSwitch("humanReview", hitl({ title: "Review grouped feedback before sharing", priority: "Medium", labels: "feedback-tidy,human-review", recipient: { channels: ["Email", "ActionCenter"], assignee: { type: "group" } }, fields: [{ id: "reviewCsv", label: "Review and edit the grouped CSV", type: "string", direction: "inOut", value: out("groupFeedback", "reviewCsv"), required: true, controlType: "textarea", description: "Original comments and reviewer names are retained. Save the reviewed value as Feedback_Tidy_Review.csv after this task is complete." }], outcomes: ["Reviewed — ready to save", "Needs another pass"], outcomePorts: true }), [
    { value: "Reviewed — ready to save", body: (b) => b
      .return({ reviewCsv: out("humanReview", "reviewCsv"), reviewStatus: js`"Reviewed by a person; ready to save or hand off"`, groupCount: out("groupFeedback", "groupCount"), commentCount: out("groupFeedback", "commentCount") }, { version: "1.0" }) },
    { value: "Needs another pass", body: (b) => b
      .return({ reviewCsv: out("humanReview", "reviewCsv"), reviewStatus: js`"Needs another review before sharing"`, groupCount: out("groupFeedback", "groupCount"), commentCount: out("groupFeedback", "commentCount") }, { name: "end2", version: "1.0" }) },
  ], { version: "1.7" })
  .layout({
    nodes: {
      start: { position: { x: 256, y: 144 }, size: { width: 96, height: 96 }, collapsed: false },
      groupFeedback: { position: { x: 448, y: 144 }, size: { width: 96, height: 96 }, collapsed: false },
      humanReview: { position: { x: 640, y: 144 }, size: { width: 96, height: 96 }, collapsed: false },
      end: { position: { x: 832, y: 48 }, size: { width: 96, height: 96 }, collapsed: false },
      end2: { position: { x: 832, y: 240 }, size: { width: 96, height: 96 }, collapsed: false },
    },
  })
  .build();

function script_groupFeedback($vars: FlowVars) {
    function tokens(text) {
      var synonyms = {
        button: 'action', cta: 'action', primary: 'main',
        find: 'prominence', hunt: 'prominence', locate: 'prominence',
        standout: 'prominence', stand: 'prominence', visible: 'prominence',
        visibility: 'prominence', lost: 'prominence', hidden: 'prominence', blends: 'prominence',
        copy: 'text', font: 'text', mobile: 'mobile', phone: 'mobile', screen: 'mobile',
        tiny: 'small', small: 'small', smaller: 'small', readable: 'legibility',
        readability: 'legibility', read: 'legibility', hard: 'legibility',
        difficult: 'prominence', tough: 'legibility', confusing: 'unclear',
        unclear: 'unclear', ambiguous: 'unclear'
      };
      var stop = {
        a: true, an: true, and: true, are: true, as: true, at: true,
        be: true, been: true, but: true, by: true, can: true, could: true,
        do: true, does: true, for: true, from: true, get: true, gets: true,
        had: true, has: true, have: true, how: true, i: true, in: true,
        is: true, it: true, its: true, just: true, little: true, more: true,
        my: true, of: true, on: true, or: true, our: true, out: true,
        page: true, please: true, should: true, some: true, that: true,
        the: true, their: true, them: true, this: true, to: true, too: true,
        was: true, we: true, were: true, with: true, would: true,
        cannot: true, where: true, complete: true
      };
      var words = text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/);
      var result = [];
      words.forEach(function (word) {
        var normalized = synonyms[word] || word;
        if (normalized.length > 2 && !stop[normalized]) result.push(normalized);
      });
      return result;
    }

    function similarity(left, right) {
      var leftTokens = Array.from(new Set(tokens(left)));
      var rightTokens = Array.from(new Set(tokens(right)));
      var shared = leftTokens.filter(function (word) { return rightTokens.indexOf(word) >= 0; });
      var unionSize = leftTokens.length + rightTokens.length - shared.length;
      return shared.length >= 2 && unionSize > 0 ? shared.length / unionSize : 0;
    }

    function csvCell(value) {
      return '"' + String(value).replace(/"/g, '""') + '"';
    }

    var feedbackText = $vars.start.output.feedbackText;
    if (typeof feedbackText !== 'string') throw new Error('feedbackText must be plain text.');
    var normalizedText = feedbackText.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
    var paragraphs = normalizedText ? normalizedText.split(/\n[ \t]*\n+/) : [];
    var comments = [];
    paragraphs.forEach(function (paragraph) {
      var cleanedParagraph = paragraph.trim();
      if (!cleanedParagraph) return;
      var lines = cleanedParagraph.split('\n');
      var firstLine = lines.shift().trim();
      var colon = firstLine.indexOf(':');
      var reviewer = colon >= 0 ? firstLine.slice(0, colon).trim() : 'Unknown';
      var text = colon >= 0 ? firstLine.slice(colon + 1).trim() : firstLine;
      if (lines.length) text = [text].concat(lines).join('\n').trim();
      if (!reviewer) reviewer = 'Unknown';
      if (!text) return;
      comments.push({
        reviewer: reviewer,
        text: text,
        terms: Array.from(new Set(tokens(text)))
      });
    });
    if (comments.length === 0) throw new Error('feedbackText must contain at least one non-empty comment paragraph.');

    var groups = [];
    comments.forEach(function (comment) {
      var bestGroup = null;
      var bestScore = 0;
      groups.forEach(function (group) {
        var pairScores = group.comments.map(function (member) { return similarity(comment.text, member.text); });
        var minScore = Math.min.apply(null, pairScores);
        var maxScore = Math.max.apply(null, pairScores);
        if (minScore >= 0.3 && maxScore > bestScore) {
          bestGroup = group;
          bestScore = maxScore;
        }
      });
      if (bestGroup) bestGroup.comments.push(comment);
      else groups.push({ comments: [comment] });
    });

    groups.forEach(function (group) {
      var shared = group.comments[0].terms.filter(function (word) {
        return group.comments.every(function (comment) { return comment.terms.indexOf(word) >= 0; });
      });
      if (group.comments.length === 1) {
        group.summary = 'Review this individual comment';
      } else if (shared.indexOf('action') >= 0 && shared.indexOf('prominence') >= 0) {
        group.summary = 'Make the primary action easier to find';
      } else if (shared.indexOf('checkout') >= 0 && shared.indexOf('prominence') >= 0) {
        group.summary = 'Make the checkout action easier to find';
      } else if (shared.indexOf('text') >= 0 && shared.indexOf('mobile') >= 0) {
        group.summary = 'Improve text readability on mobile';
      } else if (shared.length) {
        group.summary = 'Review recurring feedback about ' + shared.slice(0, 3).join(', ');
      } else {
        group.summary = 'Review related comments together';
      }
    });

    var outputRows = [['Suggested summary', 'Reviewer names', 'Original comments', 'Comment count']];
    groups.forEach(function (group) {
      outputRows.push([
        group.summary,
        group.comments.map(function (comment) { return comment.reviewer; }).join('\n'),
        group.comments.map(function (comment) { return comment.text; }).join('\n'),
        String(group.comments.length)
      ]);
    });
    var reviewCsv = outputRows.map(function (outputRow) {
      return outputRow.map(csvCell).join(',');
    }).join('\r\n');
    return { reviewCsv: reviewCsv, groupCount: groups.length, commentCount: comments.length };
  }
