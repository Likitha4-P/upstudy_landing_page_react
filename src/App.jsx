import Banner from './components/top/banner.jsx';
import Navbar from './components/top/navbar.jsx'
import Hero from './components/mainSection1/heroSection.jsx'
import Categories from './components/mainSection2/categories.jsx';    

const App = () => {

  let categories = [
    {
      item:'Mathematics',
      icon: 'https://i.pinimg.com/736x/c5/4c/db/c54cdbcc9f504d17b33d865c7095412a.jpg',
      color:'#d7e8fc'
    },
    {
      item:'Idea Generate',
      icon: 'https://i.pinimg.com/736x/9e/b8/6f/9eb86f583c31b4f01185655e92c2b44b.jpg',
      color:'#fcc99c'
    },
    {
      item:'Chemistry',
      icon: 'https://i.pinimg.com/736x/b1/6a/e4/b16ae4b29761ef48a3f9bee70c54dfc9.jpg',
      color:'#c198dd'
    },
    {
      item:'Business Analysis',
      icon: 'https://i.pinimg.com/736x/06/31/59/06315973d9400a50431c635dccec4573.jpg',
      color:'#d3683f'
    },
    {
      item:'Development',
      icon: 'https://i.pinimg.com/736x/2c/29/67/2c2967111dd451329bec842988361555.jpg',
      color:'#446578'
    },
    {
      item:'Email Marketing',
      icon: 'https://i.pinimg.com/736x/97/9f/c0/979fc038fd5956a72f9d27dc7f46c2c4.jpg',
      color:'#ff5ba7'
    },
    {
      item:'Astrologoy',
      icon: 'https://i.pinimg.com/736x/ba/a5/84/baa584cc2eb68a7ae4c93dc4bf198466.jpg',
      color:'#68dede'
    },
    {
      item:'IT/Technology',
      icon: 'https://i.pinimg.com/1200x/0a/54/95/0a5495cd16c76a84c7dada622cfd974f.jpg',
      color:'#ffbf09'
    }
  ];

 let courses = [
  {
    img:'https://i.pinimg.com/1200x/28/eb/5e/28eb5e9dbb955d67f525802bb93ff8c9.jpg',
    name:'Supervised Machine Learning: Regression And Classification',
    lessons:'24',
    ratings:5,
    instructor:'Erwin Smith',
    designation:'Python Developer',
    tag:'Build Agents'
  },
  {
    img:'https://i.pinimg.com/736x/63/83/86/638386035baa03f7b2132090383ea92d.jpg',
    name:'Deep Learning Specialization',
    lessons:'30',
    ratings:4,
    instructor:'Levi Ackerman',
    designation:'AI Researcher',
    tag:'Neural Networks'
  },
  {
    img:'https://i.pinimg.com/736x/ee/e7/5e/eee75e60e13b7361ceddc2e68014cf09.jpg',
    name:'Full Stack Web Development Bootcamp',
    lessons:'40',
    ratings:5,
    instructor:'Mikasa Ackerman',
    designation:'Full Stack Developer',
    tag:'MERN Stack'
  },
  {
    img:'https://i.pinimg.com/736x/df/6a/b3/df6ab324b30bb62681f5fa06f472307d.jpg',
    name:'Data Structures and Algorithms Masterclass',
    lessons:'35',
    ratings:5,
    instructor:'Armin Arlert',
    designation:'Software Engineer',
    tag:'Coding Interview'
  },
  {
    img:'https://i.pinimg.com/1200x/00/e9/7d/00e97d7ce1fa641d1e0c55af2a687e63.jpg',
    name:'Cloud Computing with AWS',
    lessons:'28',
    ratings:4,
    instructor:'Hange Zoe',
    designation:'Cloud Architect',
    tag:'AWS'
  },
  {
    img:'https://i.pinimg.com/736x/48/f6/97/48f697e168ce4ebbe40f6ae094b5e134.jpg',
    name:'Cyber Security Fundamentals',
    lessons:'22',
    ratings:3,
    instructor:'Jean Kirstein',
    designation:'Security Analyst',
    tag:'Ethical Hacking'
  },
  {
    img:'https://i.pinimg.com/736x/a1/05/78/a105781147223845579f82855d89c7b6.jpg',
    name:'UI/UX Design Principles',
    lessons:'18',
    ratings:5,
    instructor:'Historia Reiss',
    designation:'Product Designer',
    tag:'Design Thinking'
  },
  {
    img:'https://i.pinimg.com/736x/4a/0b/7d/4a0b7dc41b01ebe6057b182b09647efc.jpg',
    name:'React & Next.js Complete Guide',
    lessons:'32',
    ratings:5,
    instructor:'Eren Yeager',
    designation:'Frontend Developer',
    tag:'React'
  }
];
  return (
    <>
      <Banner />
      <Navbar />
      <Hero />
      <Categories categories={categories} courses={courses}/>
     

    </>
  )
}

export default App
