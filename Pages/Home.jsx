import Card from "../components/Card";
import Button from "../Components/Button";
import { MOCK_ACCOUNTS, MOCK_TRANSACTIONS, formatGBP } from "../data/mock";

export default function Home({ userName, onGoTransfer, onGoHelp, simplifiedMode }) {
  return (
    <>
      <Card title={`Hello, ${userName}`} actions={<Button variant="ghost">Refresh</Button>}>
        <p className="p">
          {simplifiedMode
            ? "Simplified mode is on. Only the most important actions are shown."
            : "Choose a task below. The most common actions are kept on the first screen."}
        </p>

        <div className="ctaRow">
          <Button onClick={onGoTransfer}>Send money</Button>
          <Button variant="secondary" onClick={onGoHelp}>
            Help
          </Button>
        </div>
      </Card>

      {/* Always show accounts */}
      <div className="cols">
        <Card title="Your accounts">
          <ul className="list" aria-label="Account list">
            {MOCK_ACCOUNTS.map((a) => (
              <li key={a.id} className="list__item">
                <div>
                  <div className="strong">{a.name}</div>
                  <div className="muted">{a.number}</div>
                </div>
                <div className="amount">{formatGBP(a.balance)}</div>
              </li>
            ))}
          </ul>
        </Card>

        {/* Hide this section in simplified mode */}
        {!simplifiedMode ? (
          <Card title="Recent activity">
            <ul className="list" aria-label="Recent transactions">
              {MOCK_TRANSACTIONS.map((t) => (
                <li key={t.id} className="list__item">
                  <div>
                    <div className="strong">{t.desc}</div>
                    <div className="muted">{t.date}</div>
                  </div>
                  <div className={`amount ${t.amount < 0 ? "neg" : "pos"}`}>
                    {t.amount < 0 ? "−" : "+"}
                    {formatGBP(Math.abs(t.amount))}
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        ) : null}
      </div>
    </>
  );
}
