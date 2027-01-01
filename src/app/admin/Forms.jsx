"use client";

import {
  startTransition,
  useActionState,
  useState,
  useTransition,
} from "react";
import { entryFields, sectionFields, texts } from "@/lib/sections";
import {
  deleteEntry,
  deleteSection,
  moveEntry,
  moveSection,
  saveEntry,
  saveSection,
  saveTexts,
} from "./actions";
import { input, primaryButton } from "./styles";

const arrowButton =
  "size-11 cursor-pointer text-muted hover:text-accent disabled:cursor-default disabled:text-[#3a3a3a]";

function Field({ name, field, defaultValue }) {
  const notes = [field.hint, field.optional && "optional"].filter(Boolean);
  const Control = field.multiline || field.list ? "textarea" : "input";

  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[13px] text-muted">
        {field.name}
        {notes.length > 0 && (
          <span className="text-faint"> ({notes.join(", ")})</span>
        )}
      </span>
      <Control
        name={name}
        defaultValue={
          field.list ? (defaultValue ?? []).join("\n") : (defaultValue ?? "")
        }
        rows={Control === "textarea" ? 4 : undefined}
        className={input}
      />
    </label>
  );
}

function Checkbox({ name, defaultChecked, children }) {
  return (
    <label className="flex min-h-11 items-center gap-2.5 text-sm">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="size-4 accent-accent"
      />
      {children}
    </label>
  );
}

// Shared by every form. Save stays off until something changes, and a refused
// save keeps what was typed.
function Form({ action, hidden, fields, values, button, isNew, children }) {
  const [state, submit, pending] = useActionState(action, null);
  const [changed, setChanged] = useState(false);

  return (
    <form
      className="flex flex-col gap-4"
      onChange={() => setChanged(true)}
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        setChanged(false);
        startTransition(() => submit(formData));
      }}
    >
      {Object.entries(hidden).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      {Object.entries(fields).map(([name, field]) => (
        <Field
          key={name}
          name={name}
          field={field}
          defaultValue={values?.[name]}
        />
      ))}
      {children}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="submit"
          disabled={pending || !(isNew || changed || state?.error)}
          className={primaryButton}
        >
          {pending ? "Saving…" : button}
        </button>
        <span role="status" className="text-sm">
          {!pending && state?.error && (
            <span className="text-[#e7a07a]">{state.error}</span>
          )}
          {!pending && !changed && state?.ok && (
            <span className="text-accent">{state.ok}</span>
          )}
        </span>
      </div>
    </form>
  );
}

export function TextsForm({ page, values }) {
  return (
    <Form
      action={saveTexts}
      hidden={{ page }}
      fields={texts[page]}
      values={values}
      button="Save"
    />
  );
}

export function SectionForm({ page, section }) {
  return (
    <Form
      action={saveSection}
      hidden={section ? { id: section.id } : { page }}
      fields={sectionFields}
      values={section}
      button={section ? "Save section" : "Add section"}
      isNew={!section}
    >
      <div className="flex flex-wrap gap-x-6">
        <Checkbox name="showTitle" defaultChecked={section?.showTitle ?? true}>
          Show the title
        </Checkbox>
        <Checkbox name="published" defaultChecked={section?.published ?? true}>
          Show on the site
        </Checkbox>
      </div>
    </Form>
  );
}

export function EntryForm({ sectionId, entry }) {
  return (
    <Form
      action={saveEntry}
      hidden={entry ? { id: entry.id } : { sectionId }}
      fields={entryFields}
      values={entry}
      button={entry ? "Save" : "Add item"}
      isNew={!entry}
    >
      <Checkbox name="published" defaultChecked={entry?.published ?? true}>
        Show on the site
      </Checkbox>
    </Form>
  );
}

const tools = {
  entry: { move: moveEntry, remove: deleteEntry },
  section: { move: moveSection, remove: deleteSection },
};

export function Tools({ type, id, name, isFirst, isLast, warning = "" }) {
  const [pending, start] = useTransition();
  const { move, remove } = tools[type];

  return (
    <div className="flex shrink-0 items-center">
      <button
        type="button"
        disabled={pending || isFirst}
        aria-label={`Move ${name} up`}
        onClick={() => start(() => move(id, "up"))}
        className={arrowButton}
      >
        ↑
      </button>
      <button
        type="button"
        disabled={pending || isLast}
        aria-label={`Move ${name} down`}
        onClick={() => start(() => move(id, "down"))}
        className={arrowButton}
      >
        ↓
      </button>
      <button
        type="button"
        disabled={pending}
        aria-label={`Remove ${name}`}
        onClick={() => {
          if (
            window.confirm(`Remove "${name}"?${warning} This can't be undone.`)
          ) {
            start(() => remove(id));
          }
        }}
        className="min-h-11 cursor-pointer pl-2 text-sm text-[#f08a7a] hover:underline disabled:text-faint"
      >
        Remove
      </button>
    </div>
  );
}
