import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

export function generateResumePDF(): Promise<string> {
  return new Promise((resolve, reject) => {
    try {
      const publicDir = path.join(process.cwd(), "public");
      if (!fs.existsSync(publicDir)) {
        fs.mkdirSync(publicDir, { recursive: true });
      }

      const destPath = path.join(publicDir, "Shamanth_Shetty_Resume.pdf");
      
      // Create a document
      const doc = new PDFDocument({
        size: "LETTER",
        margins: { top: 40, bottom: 40, left: 40, right: 40 }
      });

      const writeStream = fs.createWriteStream(destPath);
      doc.pipe(writeStream);

      // Colors
      const primaryColor = "#1e1b4b"; // Deep Indigo/Navy
      const secondaryColor = "#4f46e5"; // Indigo Blue
      const textColor = "#1f2937"; // Charcoal Dark Gray
      const lightTextColor = "#4b5563"; // Muted Gray
      const dividerColor = "#e5e7eb"; // Border color

      // Title/Header
      doc.font("Helvetica-Bold")
         .fontSize(24)
         .fillColor(primaryColor)
         .text("SHAMANTH SHETTY", { align: "center" });
      
      doc.moveDown(0.2);
      
      doc.font("Helvetica-Oblique")
         .fontSize(10)
         .fillColor(secondaryColor)
         .text("Full-Stack Developer | final-year Computer Science & Design Student", { align: "center" });

      doc.moveDown(0.4);

      // Contact Details Row
      doc.font("Helvetica")
         .fontSize(8.5)
         .fillColor(lightTextColor)
         .text("Email: shettyshamanthshetty@gmail.com   |   Phone: +91 7892259120   |   Location: Mangalore, India", { align: "center" });
      
      doc.text("GitHub: github.com/shamanthshetty99   |   LinkedIn: linkedin.com/in/shamanthshetty99", { align: "center" });

      doc.moveDown(0.8);

      // Function to draw horizontal rule section headings
      const drawSectionHeading = (title: string) => {
        doc.moveDown(0.5);
        doc.font("Helvetica-Bold")
           .fontSize(11)
           .fillColor(primaryColor)
           .text(title.toUpperCase(), { underline: false });
        
        // Draw elegant line
        const currentY = doc.y + 2;
        doc.moveTo(40, currentY)
           .lineTo(572, currentY)
           .strokeColor(dividerColor)
           .lineWidth(1)
           .stroke();
        
        doc.moveDown(0.6);
      };

      // 1. PROFESSIONAL SUMMARY
      drawSectionHeading("Professional Summary");
      doc.font("Helvetica")
         .fontSize(9.5)
         .fillColor(textColor)
         .text(
           "Results-driven Full-Stack Developer and final-year Computer Science and Design student with hands-on experience in building scalable web and mobile applications using React, Java, Spring Boot, and MySQL. Passionate about solving real-world problems through clean-code architecture and immersive UI layouts.",
           { align: "justify", lineGap: 2.5 }
         );

      // 2. EDUCATION
      drawSectionHeading("Education");
      
      // BE
      doc.font("Helvetica-Bold")
         .fontSize(10)
         .fillColor(textColor)
         .text("B.E in Computer Science and Design", { continued: true })
         .font("Helvetica")
         .fillColor(lightTextColor)
         .text("  |  Canara Engineering College, Bantwala", { continued: true })
         .font("Helvetica-Bold")
         .fillColor(secondaryColor)
         .text("   (2022 - 2026)", { align: "right" });

      doc.font("Helvetica")
         .fontSize(9)
         .fillColor(lightTextColor)
         .text("CGPA: 8.46 / 10.0   |   Mangaluru, Karnataka, India");
      
      doc.moveDown(0.4);

      // PUC
      doc.font("Helvetica-Bold")
         .fontSize(10)
         .fillColor(textColor)
         .text("PUC (12th Grade) - PCME", { continued: true })
         .font("Helvetica")
         .fillColor(lightTextColor)
         .text("  |  SDPT PU College, Kateel", { continued: true })
         .font("Helvetica-Bold")
         .fillColor(secondaryColor)
         .text("   (2021 - 2022)", { align: "right" });

      doc.font("Helvetica")
         .fontSize(9)
         .fillColor(lightTextColor)
         .text("Score: 79.66%   |   PCME (Physics, Chemistry, Math, Electronics)");

      // 3. WORK EXPERIENCE
      drawSectionHeading("Work Experience");
      
      doc.font("Helvetica-Bold")
         .fontSize(10)
         .fillColor(textColor)
         .text("Full Stack Java Developer Intern", { continued: true })
         .font("Helvetica")
         .fillColor(lightTextColor)
         .text("  |  Glowlogics Solutions Pvt Ltd", { continued: true })
         .font("Helvetica-Bold")
         .fillColor(secondaryColor)
         .text("   (02/2026 - 05/2026)", { align: "right" });

      doc.font("Helvetica-Oblique")
         .fontSize(8.5)
         .fillColor(lightTextColor)
         .text("Bangalore, India (VTU-Aligned Internship Framework)");
      
      doc.moveDown(0.3);

      const renderBullet = (text: string) => {
        doc.font("Helvetica")
           .fontSize(9)
           .fillColor(textColor)
           .text("•  ", { continued: true })
           .text(text, { lineGap: 2 });
      };

      renderBullet("Developed robust RESTful backend APIs using Java, Spring Boot, and MySQL to support secure client data exchanges.");
      renderBullet("Contributed heavily to frontend module components using React.js and modern styling workflows.");
      renderBullet("Gained deep practical exposure to code reviews, version control (Git/GitHub), agile sprint planning, and system debugging.");

      // 4. SELECTED PROJECTS
      drawSectionHeading("Selected Projects");

      // Project 1
      doc.font("Helvetica-Bold")
         .fontSize(10)
         .fillColor(textColor)
         .text("WorkHub - Full-Stack Employee Self-Service Portal", { continued: true })
         .font("Helvetica")
         .fillColor(lightTextColor)
         .text("  |  Spring Boot, React, PostgreSQL", { continued: true })
         .font("Helvetica-Bold")
         .fillColor(secondaryColor)
         .text("   (11/2025 - 12/2025)", { align: "right" });

      renderBullet("Engineered a full-stack employee self-service hub with vacation request workflows, dynamic reports, and leave approvals.");
      renderBullet("Implemented robust JWT-based role authentication (RBAC) and automated attendance PDF report compilation services.");
      
      doc.moveDown(0.3);

      // Project 2
      doc.font("Helvetica-Bold")
         .fontSize(10)
         .fillColor(textColor)
         .text("Ragaamitra - AI-Powered Tabla Learning App", { continued: true })
         .font("Helvetica")
         .fillColor(lightTextColor)
         .text("  |  Kotlin, TensorFlow Lite, Python", { continued: true })
         .font("Helvetica-Bold")
         .fillColor(secondaryColor)
         .text("   (01/2026 - 03/2026)", { align: "right" });

      renderBullet("Developed an offline-capable native Android app for automated Indian classical music stroke classification.");
      renderBullet("Grounded local mic inputs against an FFT audio analyzer and an optimized on-device TensorFlow Lite model.");
      renderBullet("Received the Top 5 Best Project Distinction in final-year academic panels among multiple software designs.");

      doc.moveDown(0.3);

      // Project 3
      doc.font("Helvetica-Bold")
         .fontSize(10)
         .fillColor(textColor)
         .text("Maison - Modern E-Commerce Application", { continued: true })
         .font("Helvetica")
         .fillColor(lightTextColor)
         .text("  |  Spring Boot, HTML5, JavaScript", { continued: true })
         .font("Helvetica-Bold")
         .fillColor(secondaryColor)
         .text("   (04/2026 - 05/2026)", { align: "right" });

      renderBullet("Created an adaptive e-commerce store with product browsing, cart managers, checkout simulations, and product filters.");

      // 5. TECHNICAL SKILLS
      drawSectionHeading("Technical Skills");
      
      doc.font("Helvetica-Bold").fontSize(9).fillColor(textColor).text("Languages: ", { continued: true })
         .font("Helvetica").fillColor(lightTextColor).text("Java, JavaScript, TypeScript, Python, C, SQL")
         .moveDown(0.1);

      doc.font("Helvetica-Bold").fontSize(9).fillColor(textColor).text("Backend: ", { continued: true })
         .font("Helvetica").fillColor(lightTextColor).text("Spring Boot, Spring Framework, REST APIs, Express.js, Node.js")
         .moveDown(0.1);

      doc.font("Helvetica-Bold").fontSize(9).fillColor(textColor).text("Frontend: ", { continued: true })
         .font("Helvetica").fillColor(lightTextColor).text("React.js, Next.js, HTML5, CSS3, Tailwind CSS, Responsive Design")
         .moveDown(0.1);

      doc.font("Helvetica-Bold").fontSize(9).fillColor(textColor).text("Databases & Tools: ", { continued: true })
         .font("Helvetica").fillColor(lightTextColor).text("MySQL, PostgreSQL, MongoDB, Docker, Git, GitHub, Android Studio, IntelliJ IDEA");

      // 6. CERTIFICATIONS & ACHIEVEMENTS
      drawSectionHeading("Certifications & Achievements");
      renderBullet("Oracle Java Foundations Certified  |  Java Beginners Certificate (Infosys Springboard)");
      renderBullet("Software Engineering Virtual Simulation (JPMorgan Chase & Co)  |  React JS Foundation (Scaler)");
      renderBullet("Introduction to MongoDB (MongoDB Inc)  |  AI Fundamentals: Foundations for AI (IBM SkillsBuild)");
      renderBullet("Top 5 Best Project Distinction award in the Engineering Faculty for the Ragaamitra AI DSP instrument system.");

      doc.end();

      writeStream.on("finish", () => {
        console.log("[Resume Generator] Finished writing resume PDF successfully to:", destPath);
        resolve(destPath);
      });

      writeStream.on("error", (err) => {
        console.error("[Resume Generator] Error writing stream:", err);
        reject(err);
      });

    } catch (e) {
      console.error("[Resume Generator] Uncaught error during compile:", e);
      reject(e);
    }
  });
}
