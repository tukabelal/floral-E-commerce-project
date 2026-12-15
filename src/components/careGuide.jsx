import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSun,
  faDroplet,
  faSeedling,
  faLeaf,
} from "@fortawesome/free-solid-svg-icons";
import "./careGuide.css";

const STEPS = [
  {
    icon: faSun,
    title: "Light first",
    body: "Bright, indirect light suits most of what we sell: a metre or two back from a south or west window. Direct midday sun scorches leaves, and a dark corner slows growth to a crawl.",
  },
  {
    icon: faDroplet,
    title: "Water by touch, not by calendar",
    body: "Push a finger two knuckles into the soil. Dry? Water slowly until it runs out of the bottom, then empty the saucer. Still damp? Leave it three days and check again.",
  },
  {
    icon: faSeedling,
    title: "A pot with a hole, always",
    body: "Roots rot in standing water. Every pot we sell with a drainage hole is meant to use it. If you love a sealed decorative pot, sit a nursery pot inside and lift it out to water.",
  },
  {
    icon: faLeaf,
    title: "Repot in spring, one size up",
    body: "When roots start circling the inside of the pot, move up about 4cm wider and no more. Fresh soil, a pot with a hole, and a week out of direct sun afterwards.",
  },
];

const CareGuide = () => (
  <section className="care" aria-labelledby="care-title">
    <div className="container">
      <div className="care-head">
        <p className="care-eyebrow">Plant care</p>
        <h2 className="care-title" id="care-title">
          Four things every plant here wants
        </h2>
        <p className="care-intro">
          Nothing we sell is fussy. Get these four right and most houseplants
          settle in within a fortnight. After that it is mostly patience.
        </p>
      </div>

      <ol className="care-grid">
        {STEPS.map((step, index) => (
          <li className="care-card" key={step.title}>
            <span className="care-badge" aria-hidden="true">
              <FontAwesomeIcon icon={step.icon} />
            </span>
            <h3 className="care-card-title">
              <span className="care-step">{String(index + 1).padStart(2, "0")}</span>
              {step.title}
            </h3>
            <p className="care-card-text">{step.body}</p>
          </li>
        ))}
      </ol>

      <p className="care-foot">
        <span>
          New to houseplants? The variegated spider plant and the low-light
          collection are the two that forgive a missed watering.
        </span>
        <Link to="/plants" className="care-link">
          Shop plants
        </Link>
        <Link to="/tools" className="care-link">
          Shop pots &amp; tools
        </Link>
      </p>
    </div>
  </section>
);

export default CareGuide;
