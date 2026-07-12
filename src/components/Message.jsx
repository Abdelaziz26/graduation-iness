import { motion } from "framer-motion";

export default function Message() {
  return (
    <motion.div
      className="message-card"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <h2>💌 إلى إيناس</h2>

      <p>
        اليوم ليس مجرد نجاح،
        بل هو ثمرة تعبكِ وصبركِ وإصراركِ.
      </p>

      <p>
        لقد أثبتِّ أن الاجتهاد يصنع المستحيل،
        وأن الأحلام تتحقق بالإيمان والعمل.
      </p>

      <p>
        ألف ألف مبروك نجاحكِ في شهادة البكالوريا،
        وأسأل الله أن يجعل القادم أجمل،
        وأن يحقق لكِ كل ما تتمنين.
      </p>

      <h3>🌹 مبروك يا إيناس ❤️</h3>
    </motion.div>
  );
}