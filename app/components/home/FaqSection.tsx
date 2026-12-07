"use client";

import { useState } from "react";
const ELECTROLYTE_ANSWER = "Each Grapefruit Zest stick contains 600 mg sodium, 500 mg potassium, and 200 mg magnesium. See the printed Supplement Facts for the full breakdown.";

function buildFaqItems() {
  return [
    {
      question: "What electrolytes does Atlas contain?",
      answer: ELECTROLYTE_ANSWER,
    },
    {
      question: "Is Atlas sugar-free?",
      answer: "Yes. The printed Grapefruit Zest label lists 0 g sugar, 5 g total carbohydrate, and 20 calories per stick.",
    },
    {
      question: "How does Atlas compare to other electrolyte mixes?",
      answer: "Compare serving size and Supplement Facts side by side; formulas vary by flavor and brand.",
    },
    {
      question: "What vitamins and amino acids are included?",
      answer:
        "See the printed Grapefruit Supplement Facts for vitamins and amounts per stick.",
    },
    {
      question: "How do I use Atlas?",
      answer:
        "Mix one stick pack with 12–16 oz of cold water and shake or stir until dissolved. Use it around training, travel, time in the heat, or any time you want to replace electrolytes.",
    },
    {
      question: "Who founded Atlas and why?",
      answer:
        'Atlas was founded by <strong>Garrett Ray</strong>, a 787 pilot who travels internationally and also trains, runs, and plays padel. He wanted a hydration product that worked across travel, training, heat, recovery, and long workdays, with clean ingredients and no sugar.',
    },
  ];
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const faqItems = buildFaqItems();

  return (
    <section className="product-faq product-faq--dark" id="faq" aria-label="Frequently Asked Questions about Atlas Hydration">
      <div className="container">
        <div className="product-faq__grid">
          <div className="product-faq__header">
            <p className="section-eyebrow">FAQ</p>
            <h2 className="product-faq__title">Questions<br />we get asked.</h2>
            <p className="product-faq__subtitle">Everything you need to know about Atlas, from ingredients to how to use it.</p>
          </div>
          <div className="product-faq__list">
            {faqItems.map((item, i) => (
              <div className={`product-faq__item${openIndex === i ? " open" : ""}`} key={i}>
                <button
                  className="product-faq__question"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  aria-expanded={openIndex === i}
                >
                  <h3 style={{ font: "inherit", margin: 0 }}>{item.question}</h3>
                  <svg className="product-faq__icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
                <div className="product-faq__answer">
                  <p dangerouslySetInnerHTML={{ __html: item.answer }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
