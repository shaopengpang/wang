import { motion, AnimatePresence } from "motion/react";
import { 
  Mail, 
  MapPin, 
  GraduationCap, 
  BookOpen, 
  FileText, 
  Award, 
  Users, 
  ChevronRight, 
  ExternalLink,
  Cpu,
  Network,
  Eye,
  Lightbulb
} from "lucide-react";
import { useState } from "react";
import { teacherInfo } from "./data";

type Lang = "zh" | "en";

const SectionTitle = ({ title, subtitle, lang }: { title: string; subtitle?: string; lang: Lang }) => (
  <div className="mb-12">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-xl text-gray-500 max-w-2xl"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

export default function App() {
  const [lang, setLang] = useState<Lang>("zh");
  const [activePubTab, setActivePubTab] = useState<"SCI" | "EI">("SCI");
  const [showAllPubs, setShowAllPubs] = useState(false);

  const filteredPubs = teacherInfo.publications.filter(p => p.type === activePubTab);
  const displayedPubs = showAllPubs ? filteredPubs : filteredPubs.slice(0, 6);

  const t = {
    about: { zh: "关于", en: "About" },
    research: { zh: "研究", en: "Research" },
    publications: { zh: "论文", en: "Publications" },
    projects: { zh: "项目", en: "Projects" },
    contact: { zh: "联系", en: "Contact" },
    contactMe: { zh: "联系我", en: "Contact Me" },
    heroTitle: { zh: <>探索复杂世界的<br />控制与智能</>, en: <>Exploring Control & Intelligence<br />in a Complex World</> },
    researchSubtitle: { zh: "致力于复杂网络控制理论及其在深度学习与机器视觉中的前沿应用。", en: "Dedicated to complex network control theory and its frontier applications in deep learning and machine vision." },
    pubSubtitle: { zh: "在 Physical Review E, Scientific Reports, Physica A 等国际权威期刊发表多篇高水平论文。", en: "Published high-level papers in authoritative international journals such as Physical Review E, Scientific Reports, and Physica A." },
    sci: { zh: "SCI 收录", en: "SCI Indexed" },
    ei: { zh: "EI 收录", en: "EI Indexed" },
    showMore: { zh: (count: number) => `查看全部 ${count} 篇论文`, en: (count: number) => `View all ${count} papers` },
    showLess: { zh: "收起部分论文", en: "Show Less" },
    projectTitle: { zh: "科研项目", en: "Research Projects" },
    projectSubtitle: { zh: "主持国家自然科学基金、山东省科技型中小企业创新能力提升工程等多个重要项目。", en: "Leading multiple important projects including the National Natural Science Foundation of China." },
    patentTitle: { zh: "发明专利", en: "Patents" },
    patentSubtitle: { zh: "在自动化算法、心电信号分类、光学透镜加工等领域拥有多项授权专利。", en: "Holds multiple authorized patents in automated algorithms, ECG classification, and optical lens processing." },
    awardTitle: { zh: "荣誉获奖", en: "Awards & Honors" },
    studentTitle: { zh: "指导学生", en: "Students" },
    studentSubtitle: { zh: "多名毕业生进入知名企业及高校任职。", en: "Many graduates have joined well-known enterprises and universities." },
    contactTitle: { zh: "联系方式", en: "Contact Information" },
    aboutSite: { zh: "关于本站", en: "About This Site" },
    siteDesc: { zh: "本网站展示了庞少鹏博士在复杂网络控制、深度学习及机器视觉领域的学术成果与科研动态。欢迎学术交流与合作。", en: "This website showcases Dr. Shao-peng Pang's academic achievements and research in complex network control, deep learning, and machine vision." },
    ongoing: { zh: "目前在研项目进行中", en: "Research projects currently ongoing" },
    privacy: { zh: "隐私政策", en: "Privacy Policy" },
    statement: { zh: "学术声明", en: "Academic Statement" },
    budget: { zh: "预算", en: "Budget" },
    morePatents: { zh: (count: number) => `等共 ${count} 项专利...`, en: (count: number) => `and ${count} more patents...` }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight">{teacherInfo.name[lang]}</span>
            <span className="text-gray-400 font-light">|</span>
            <span className="text-gray-500 text-sm hidden sm:inline">{teacherInfo.name.en}</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#about" className="hover:text-apple-blue transition-colors">{t.about[lang]}</a>
            <a href="#research" className="hover:text-apple-blue transition-colors">{t.research[lang]}</a>
            <a href="#publications" className="hover:text-apple-blue transition-colors">{t.publications[lang]}</a>
            <a href="#projects" className="hover:text-apple-blue transition-colors">{t.projects[lang]}</a>
            <a href="#contact" className="hover:text-apple-blue transition-colors">{t.contact[lang]}</a>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setLang(lang === "zh" ? "en" : "zh")}
              className="text-xs font-bold px-3 py-1 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              {lang === "zh" ? "EN" : "中文"}
            </button>
            <a 
              href={`mailto:${teacherInfo.email}`}
              className="bg-apple-black text-white px-4 py-2 rounded-full text-sm font-medium hover:opacity-80 transition-opacity"
            >
              {t.contactMe[lang]}
            </a>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        {/* Hero Section */}
        <section id="about" className="py-20 md:py-32 px-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="text-6xl md:text-7xl font-bold tracking-tighter mb-6 leading-[1.1]">
                {t.heroTitle[lang]}
              </h1>
              <p className="text-2xl text-gray-500 mb-8 font-light leading-relaxed">
                {teacherInfo.title[lang]} · {teacherInfo.institution[lang]}
              </p>
              <div className="flex flex-wrap gap-4 mb-10">
                <div className="flex items-center gap-2 text-gray-600 bg-apple-gray px-4 py-2 rounded-full text-sm">
                  <GraduationCap size={18} />
                  <span>{teacherInfo.education[lang]}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 bg-apple-gray px-4 py-2 rounded-full text-sm">
                  <Mail size={18} />
                  <span>{teacherInfo.email}</span>
                </div>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                {teacherInfo.bio[lang]}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative max-w-[280px] mx-auto aspect-[3/4] rounded-[2rem] overflow-hidden shadow-xl group"
            >
              <img 
                src="/psp.jpeg" 
                alt={teacherInfo.name[lang]}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            </motion.div>
          </div>
        </section>

        {/* Research Fields - Bento Grid */}
        <section id="research" className="py-24 bg-apple-gray/50 px-6">
          <div className="max-w-7xl mx-auto">
            <SectionTitle 
              title={t.research[lang]} 
              subtitle={t.researchSubtitle[lang]} 
              lang={lang}
            />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div 
                whileHover={{ y: -5 }}
                className="md:col-span-2 bento-card bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-apple-blue mb-6">
                    <Network size={24} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{teacherInfo.researchFields[lang][0]}</h3>
                  <p className="text-gray-500 leading-relaxed">
                    {lang === "zh" 
                      ? "研究复杂网络拓扑结构与动力学行为之间的深层联系，探索网络可控性、可观测性及其鲁棒性优化。"
                      : "Study the deep connections between topology and dynamics in complex networks, exploring controllability, observability, and robustness optimization."}
                  </p>
                </div>
                <div className="mt-8 flex gap-2">
                  <span className="px-3 py-1 bg-apple-gray rounded-full text-xs font-medium">{lang === "zh" ? "结构可控性" : "Structural Controllability"}</span>
                  <span className="px-3 py-1 bg-apple-gray rounded-full text-xs font-medium">{lang === "zh" ? "边动力学" : "Edge Dynamics"}</span>
                  <span className="px-3 py-1 bg-apple-gray rounded-full text-xs font-medium">{lang === "zh" ? "多层网络" : "Multilayer Networks"}</span>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -5 }}
                className="bento-card bg-white border border-gray-100 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-apple-blue mb-6">
                    <Cpu size={24} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{teacherInfo.researchFields[lang][1]}</h3>
                  <p className="text-gray-500 leading-relaxed">
                    {lang === "zh"
                      ? "利用图卷积神经网络、残差网络等先进架构解决工业与医疗领域的复杂模式识别问题。"
                      : "Utilizing advanced architectures like Graph Convolutional Networks and ResNet to solve complex pattern recognition problems in industrial and medical fields."}
                  </p>
                </div>
                <div className="mt-8">
                  <ChevronRight className="text-apple-blue/40" />
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -5 }}
                className="bento-card bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500 mb-6">
                    <Eye size={24} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{teacherInfo.researchFields[lang][2]}</h3>
                  <p className="text-gray-500 leading-relaxed">
                    {lang === "zh"
                      ? "开发高效的视觉检测算法，应用于菲涅尔透镜中心定位、缺陷分割及运动跟踪系统。"
                      : "Developing efficient visual detection algorithms applied to Fresnel lens center positioning, defect segmentation, and motion tracking systems."}
                  </p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -5 }}
                className="md:col-span-2 bento-card bg-white flex flex-col justify-between"
              >
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <BookOpen size={20} className="text-apple-blue" />
                      {lang === "zh" ? "主讲课程" : "Courses"}
                    </h3>
                    <ul className="space-y-3">
                      {teacherInfo.courses[lang].map((course, i) => (
                        <li key={i} className="text-gray-600 flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-apple-blue" />
                          {course}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col justify-center items-center text-center p-6 bg-apple-gray rounded-2xl">
                    <span className="text-5xl font-bold text-apple-black mb-2">26+</span>
                    <span className="text-sm text-gray-500 uppercase tracking-widest">{lang === "zh" ? "学术论文发表" : "Publications"}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Publications */}
        <section id="publications" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <SectionTitle 
                title={t.publications[lang]} 
                subtitle={t.pubSubtitle[lang]} 
                lang={lang}
              />
              <div className="flex bg-apple-gray p-1 rounded-xl mb-12 md:mb-0">
                <button 
                  onClick={() => setActivePubTab("SCI")}
                  className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activePubTab === "SCI" ? "bg-white shadow-sm text-apple-black" : "text-gray-500 hover:text-apple-black"}`}
                >
                  {t.sci[lang]}
                </button>
                <button 
                  onClick={() => setActivePubTab("EI")}
                  className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activePubTab === "EI" ? "bg-white shadow-sm text-apple-black" : "text-gray-500 hover:text-apple-black"}`}
                >
                  {t.ei[lang]}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePubTab + showAllPubs}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid gap-4"
                >
                  {displayedPubs.map((pub, index) => (
                    <motion.div 
                      key={pub.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="group p-6 rounded-2xl border border-gray-100 hover:border-apple-blue/20 hover:bg-apple-blue/[0.02] transition-all"
                    >
                      <div className="flex flex-col md:flex-row gap-4 justify-between">
                        <div className="flex-1">
                          <span className="text-xs font-bold text-apple-blue uppercase tracking-wider mb-2 block">
                            [{index + 1}] {pub.journal} · {pub.year}
                          </span>
                          <h4 className="text-lg font-semibold mb-2 group-hover:text-apple-blue transition-colors">
                            {pub.title}
                          </h4>
                          <p className="text-sm text-gray-500">
                            {pub.authors.split("*").map((part, i, arr) => (
                              <span key={i}>
                                {part}
                                {i < arr.length - 1 && <span className="text-apple-blue font-bold">*</span>}
                              </span>
                            ))}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-xs font-mono text-gray-400">{pub.details}</span>
                          <div className="w-8 h-8 rounded-full bg-apple-gray flex items-center justify-center text-gray-400 group-hover:bg-apple-blue group-hover:text-white transition-all">
                            <ExternalLink size={14} />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {filteredPubs.length > 6 && (
              <div className="mt-12 text-center">
                <button 
                  onClick={() => setShowAllPubs(!showAllPubs)}
                  className="inline-flex items-center gap-2 text-apple-blue font-medium hover:underline"
                >
                  {showAllPubs ? t.showLess[lang] : t.showMore[lang](filteredPubs.length)}
                  <ChevronRight size={16} className={showAllPubs ? "rotate-90" : ""} />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Projects & Patents */}
        <section id="projects" className="py-24 bg-white px-6 overflow-hidden border-t border-gray-100">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-20">
              <div>
                <SectionTitle 
                  title={t.projectTitle[lang]} 
                  subtitle={t.projectSubtitle[lang]} 
                  lang={lang}
                />
                <div className="space-y-8">
                  {teacherInfo.projects.map((project, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="relative pl-8 border-l border-gray-100"
                    >
                      <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] rounded-full bg-apple-blue" />
                      <span className="text-xs font-medium text-apple-blue uppercase tracking-widest block mb-2">
                        {project.period} · {project.role[lang]}
                      </span>
                      <h4 className="text-xl font-bold mb-2 text-apple-black">{project.title[lang]}</h4>
                      <p className="text-gray-500 text-sm mb-2">{project.name[lang]}</p>
                      <div className="flex gap-4 text-xs text-gray-400">
                        <span>{t.budget[lang]}: {project.budget}</span>
                        <span className="px-2 py-0.5 rounded bg-apple-gray border border-gray-200 text-gray-600">{project.status[lang]}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div>
                <SectionTitle 
                  title={t.patentTitle[lang]} 
                  subtitle={t.patentSubtitle[lang]} 
                  lang={lang}
                />
                <div className="grid gap-4">
                  {teacherInfo.patents.slice(0, 8).map((patent, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="p-4 rounded-xl bg-apple-gray/50 border border-gray-100 hover:bg-apple-gray transition-colors"
                    >
                      <div className="flex gap-3">
                        <Lightbulb size={18} className="text-apple-blue shrink-0 mt-1" />
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {patent}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                  <p className="text-sm text-gray-400 mt-4 italic">{t.morePatents[lang](11)}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Awards & Students */}
        <section className="py-24 px-6 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <SectionTitle title={t.awardTitle[lang]} lang={lang} />
                <div className="space-y-6">
                  {teacherInfo.awards[lang].map((award, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="flex gap-4 items-start"
                    >
                      <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 shrink-0">
                        <Award size={20} />
                      </div>
                      <p className="text-lg text-gray-700 font-medium pt-1">{award}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div>
                <SectionTitle title={t.studentTitle[lang]} subtitle={t.studentSubtitle[lang]} lang={lang} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {teacherInfo.students.map((student, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      className="p-4 rounded-2xl bg-apple-gray border border-transparent hover:border-apple-blue/10 transition-all"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-apple-blue">
                          <Users size={14} />
                        </div>
                        <span className="font-bold">{student.name[lang]}</span>
                        <span className="text-xs text-gray-400 ml-auto">{student.year}</span>
                      </div>
                      <p className="text-xs text-gray-500 font-medium mb-1">{student.company[lang]}</p>
                      <p className="text-xs text-gray-400">{student.role[lang]}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Footer */}
        <footer id="contact" className="py-24 bg-apple-gray px-6">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-[3rem] p-12 md:p-20 shadow-sm border border-gray-100">
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h2 className="text-4xl font-bold mb-8">{t.contactTitle[lang]}</h2>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-apple-gray flex items-center justify-center text-apple-black">
                        <Mail size={24} />
                      </div>
                      <div>
                        <p className="text-sm text-gray-400 uppercase tracking-widest font-bold">Email</p>
                        <a href={`mailto:${teacherInfo.email}`} className="text-xl font-medium hover:text-apple-blue transition-colors">
                          {teacherInfo.email}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-apple-gray flex items-center justify-center text-apple-black">
                        <MapPin size={24} />
                      </div>
                      <div>
                        <p className="text-sm text-gray-400 uppercase tracking-widest font-bold">Address</p>
                        <p className="text-xl font-medium">{teacherInfo.address[lang]}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col justify-center">
                  <div className="p-8 bg-apple-gray rounded-3xl">
                    <h3 className="text-xl font-bold mb-4">{t.aboutSite[lang]}</h3>
                    <p className="text-gray-500 leading-relaxed mb-6">
                      {t.siteDesc[lang]}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <span>{t.ongoing[lang]}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-20 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
                <p>© 2026 {teacherInfo.name[lang]} · {teacherInfo.institution[lang]}</p>
                <div className="flex gap-6">
                  <a href="#" className="hover:text-apple-black transition-colors">{t.privacy[lang]}</a>
                  <a href="#" className="hover:text-apple-black transition-colors">{t.statement[lang]}</a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}


