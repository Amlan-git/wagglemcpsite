import assert from "node:assert/strict";
import test from "node:test";

test("defines an accurate Observe, Persist, Recall story", async () => {
  const contentModule = await import("./how-it-works-content").catch(() => null);

  assert.ok(contentModule, "the How It Works content module should exist");

  const stages = contentModule.HOW_IT_WORKS_STAGES;
  assert.deepEqual(
    stages.map((stage) => stage.label),
    ["Observe", "Persist", "Recall"]
  );

  const [observe, persist, recall] = stages;
  const observeText = JSON.stringify(observe);
  const persistText = JSON.stringify(persist);
  const recallText = JSON.stringify(recall);
  const recallCode = recall.code.map((line) => line.line).join("\n");
  const allText = JSON.stringify(stages);

  assert.match(observeText, /observe_conversation/);
  assert.match(observeText, /verbatim_stored/);
  assert.match(observeText, /decision · fact/);
  assert.match(observeText, /derived_from/);
  assert.match(observeText, /project · agent_id · session_id/);

  assert.match(persistText, /~\/\.waggle\/waggle\.db/);
  assert.match(persistText, /updates/);
  assert.match(persistText, /valid_to/);
  assert.match(persistText, /\.abhi/);

  assert.match(recallText, /prime_context/);
  assert.match(recallText, /query_graph/);
  assert.match(recallCode, /retrieval_mode: "hybrid"/);
  assert.match(recallText, /build_context/);
  assert.match(recallText, /advanced/i);

  for (const stage of stages) {
    assert.match(
      JSON.stringify(stage),
      /PostgreSQL|MySQL/,
      `${stage.label} should continue the database decision story`
    );
  }

  assert.doesNotMatch(
    allText,
    /append-only|never overwrite|memory\.sqlite|updated_by|microsecond/i
  );
});
