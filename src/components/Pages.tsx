import About from '../sections/About';
import Contact from '../sections/Contact';
import Education from '../sections/Education';
import Experience from '../sections/Experience';
import Home from '../sections/Home';
import Projects from '../sections/Projects';
import Section from './Section';
import Skills from '../sections/Skills';

const pagesMap: { [key: string]: ({ cv }) => JSX.Element } = {
    home: Home,
    about: About,
    projects: Projects,
    experience: Experience,
    education: Education,
    skills: Skills,
    contact: Contact,
};

const Pages = ({ cv }) => {
    return Object.keys(cv.pages)
        .filter((key: string) => cv.pages[key] === 'true')
        .map((key: string) => {
            return { name: key, page: pagesMap[key] };
        })
        .map((item: any, index: number) => (
            <Section name={item.name} key={index} index={index} page={item.page({ cv })} />
        ));
};

export default Pages;
