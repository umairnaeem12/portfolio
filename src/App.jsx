import { useEffect, useState } from "react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Diagnosis from "./components/Diagnosis";
import Audiences from "./components/Audiences";
import Services from "./components/Services";
import Process from "./components/Process";
import Projects from "./components/Projects";
import ClientWork from "./components/ClientWork";
import Pricing from "./components/Pricing";
import Experience from "./components/Experience";
import Testimonials from "./components/Testimonials";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { topics } from "./content/site";
import { startMotion } from "./motion";

const App = () => {
  // Lives here so the diagnosis and pricing sections can start the contact message.
  // `starter` is the text we put in the box, which tells us if the visitor has written anything.
  const [enquiry, setEnquiry] = useState({ topic: topics[0].name, message: "", starter: "" });

  const startEnquiry = (topic, starter = topics.find(({ name }) => name === topic).starter) =>
    setEnquiry((current) => {
      const written = current.message.trim() && current.message !== current.starter;
      return written ? { ...current, topic } : { topic, message: starter, starter };
    });

  useEffect(startMotion, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Diagnosis onDiscuss={startEnquiry} />
        <Audiences />
        <Services />
        <Process />
        <Projects />
        <ClientWork />
        <Pricing onDiscuss={startEnquiry} />
        <Experience />
        <Testimonials />
        <Faq />
        <Contact enquiry={enquiry} onChange={setEnquiry} onTopic={startEnquiry} />
      </main>
      <Footer />
    </>
  );
};

export default App;
