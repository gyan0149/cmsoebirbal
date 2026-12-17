import { schoolStudentTotals, studentTotals } from "../data/schools";
import { useLang } from "../i18n";
import { useSchool } from "../schoolContext";

const cell = "border-b border-slate-200 px-3 py-2 text-right tabular-nums";

// Class-wise boys and girls, a subtotal for each level and the school total.
export function StudentStrengthTable() {
  const school = useSchool();
  const { t } = useLang();
  const grand = schoolStudentTotals(school);
  if (!school.studentStrength || !grand) return null;
  return (
    <div className="overflow-x-auto rounded-md ring-1 ring-slate-200">
      <table className="w-full text-sm">
        <thead className="bg-brand-700 text-white">
          <tr>
            <th className="px-3 py-2 text-left">{t("Class", "कक्षा")}</th>
            <th className="px-3 py-2 text-right">{t("Boys", "छात्र")}</th>
            <th className="px-3 py-2 text-right">{t("Girls", "छात्राएँ")}</th>
            <th className="px-3 py-2 text-right">{t("Total", "कुल")}</th>
          </tr>
        </thead>
        {school.studentStrength.map((group) => {
          const sub = studentTotals(group.classes);
          return (
            <tbody key={group.label}>
              {group.classes.map((c) => (
                <tr key={c.cls} className="text-slate-700">
                  <td className="border-b border-slate-200 px-3 py-2">{t(`Class ${c.cls}`, `कक्षा ${c.cls}`)}</td>
                  <td className={cell}>{c.boys}</td>
                  <td className={cell}>{c.girls}</td>
                  <td className={cell}>{c.boys + c.girls}</td>
                </tr>
              ))}
              <tr className="bg-brand-50 font-semibold text-brand-800">
                <td className="border-b border-slate-200 px-3 py-2">{t(`Total, ${group.label}`, `कुल, ${group.label.replace("Classes", "कक्षा").replace("Class", "कक्षा")}`)}</td>
                <td className={cell}>{sub.boys}</td>
                <td className={cell}>{sub.girls}</td>
                <td className={cell}>{sub.total}</td>
              </tr>
            </tbody>
          );
        })}
        <tfoot>
          <tr className="bg-brand-700 font-bold text-white">
            <td className="px-3 py-2">{t("Whole school", "पूरा स्कूल")}</td>
            <td className="px-3 py-2 text-right tabular-nums">{grand.boys}</td>
            <td className="px-3 py-2 text-right tabular-nums">{grand.girls}</td>
            <td className="px-3 py-2 text-right tabular-nums">{grand.total}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
