import React from "react";
import { motion } from "framer-motion";
import { School, Globe, Leaf, Recycle, ClipboardCheck } from "lucide-react";

export default function WebQuest() {
  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(to bottom right, #d1fae5, #eff6ff)", padding: "2rem" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ fontSize: "2rem", textAlign: "center", color: "#047857", marginBottom: "1.5rem" }}
        >
          🌍 WebQuest: Indagación sobre la contaminación y la basura
        </motion.h1>
        <p><strong>Introducción:</strong> La contaminación y la acumulación de basura son problemas que afectan a muchas comunidades en todo el mundo, y las escuelas no son la excepción...</p>
        <p><strong>Tarea:</strong> Indagar, recolectar información, analizar causas, proponer soluciones y presentar un informe creativo.</p>
        <p><strong>Proceso:</strong> Día 1: Observación y planificación. Día 2: Investigación y análisis. Día 3: Propuestas y presentación.</p>
        <p><strong>Recursos:</strong> Internet (SEMARNAT, ONU, CONAGUA), videos, materiales reciclables, entrevistas.</p>
        <p><strong>Evaluación:</strong> Investigación, observación, propuestas, trabajo en equipo y presentación final.</p>
        <p><strong>Conclusión:</strong> Los estudiantes serán agentes de cambio capaces de proponer soluciones reales para su comunidad.</p>
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <button style={{ padding: "0.75rem 1.5rem", background: "#047857", color: "white", borderRadius: "0.5rem", border: "none" }}>
            🚀 ¡Comenzar WebQuest!
          </button>
        </div>
      </div>
    </div>
  );
}