import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { MdCheck } from "react-icons/md";
import Toggle from "../../Components/Toggle/Toggle";
import { getTerms, updateTerm } from "../../mock/api/terms";
import list from "../../Components/List/List.module.css";
import classes from "./Terms.module.css";

const LimitInput = ({ term, onSave, isSaving }) => {
  const [value, setValue] = useState(term.limit);
  const [saved, setSaved] = useState(false);
  const changed = value !== term.limit;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(value, () => {
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    });
  };

  return (
    <form className={classes.limit} onSubmit={handleSubmit}>
      <input
        type="number"
        min="0"
        step="0.01"
        inputMode="decimal"
        className={classes.limitInput}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-label="ბალანსის ლიმიტი"
      />
      <button type="submit" className={classes.saveBtn} disabled={!changed || isSaving}>
        {saved ? <MdCheck color="var(--green)" /> : "შენახვა"}
      </button>
    </form>
  );
};

const Terms = () => {
  const queryClient = useQueryClient();
  const { data: terms = [], isLoading, isError } = useQuery({
    queryKey: ["terms"],
    queryFn: getTerms,
  });

  const mutation = useMutation({
    mutationFn: ({ id, patch }) => updateTerm(id, patch),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["terms"] }),
  });

  const update = (id, patch, onSuccess) => mutation.mutate({ id, patch }, { onSuccess });
  const isSavingRow = (id) => mutation.isPending && mutation.variables?.id === id;

  return (
    <div className={list.page}>
      <div className={list.head}>
        <h1 className={list.title}>სამუშაო პირობები</h1>
      </div>

      <div className={list.tableWrap}>
        <table className={`${list.table} ${classes.table}`}>
          <thead>
            <tr>
              <th>დასახელება</th>
              <th>სტატუსი</th>
              <th>პრიორიტეტი</th>
              <th>ბალანსის ლიმიტი</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr><td colSpan={4} className={list.empty}>იტვირთება...</td></tr>
            )}
            {isError && (
              <tr><td colSpan={4} className={list.empty}>დაფიქსირდა შეცდომა</td></tr>
            )}
            {terms.map((t) => (
              <tr key={t.id}>
                <td className={classes.name}>{t.name}</td>
                <td className={classes.status} data-label="სტატუსი">
                  <Toggle
                    checked={t.active}
                    label="სტატუსი"
                    disabled={isSavingRow(t.id)}
                    onChange={(active) => update(t.id, { active })}
                  />
                </td>
                <td className={classes.priority} data-label="პრიორიტეტი">
                  <input
                    type="radio"
                    name="priority"
                    className={classes.radio}
                    checked={t.priority}
                    onChange={() => update(t.id, { priority: true })}
                    aria-label="პრიორიტეტი"
                  />
                </td>
                <td className={classes.limitCell}>
                  {/* key: სერვერიდან ახალი მნიშვნელობა რომ მოვა, input თავიდან ინიციალიზდება */}
                  <LimitInput
                    key={t.limit}
                    term={t}
                    isSaving={isSavingRow(t.id)}
                    onSave={(limit, done) => update(t.id, { limit }, done)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Terms;