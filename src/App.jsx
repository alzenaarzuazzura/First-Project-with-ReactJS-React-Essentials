import { useState, Fragment } from 'react';
import CoreConcept from './components/CoreConcept.jsx';
import Header from './components/Header/Header.jsx';
import TabButton from './components/TabButton.jsx';
import { CORE_CONCEPTS } from './data.js';
import { EXAMPLES } from './data.js';

function App() {
  const [selectTopic, setSelectTopic] = useState();
  function handleSelect(selectedButton) {
    setSelectTopic(selectedButton);
  }

  console.log('APP COMPONENTS EXCUTING');

  let tabContent = <p>Please select a topic</p>;

  if (selectTopic) {
    tabContent = (
      <div id='tab-content'>
        <h3>{EXAMPLES[selectTopic].title}</h3>
        <p>{EXAMPLES[selectTopic].description}</p>
        <pre>
          <code>{EXAMPLES[selectTopic].code}</code>
        </pre>
      </div>
    );
  }

  return ( 
    <Fragment>
      <Header />
      <main>
        <section id='core-concepts'>
          <h2>Core Concepts</h2>
          <ul>
            {CORE_CONCEPTS.map((conceptItem) => (<CoreConcept key={conceptItem.title} {...conceptItem} />))}
          </ul>
        </section>
        <h2>Time to get started!</h2>
        <section id='examples'>
          <h2>Examples</h2>
          <menu>
            <TabButton 
              isSelect={selectTopic === 'components'} onSelect={() => handleSelect('components')}>
                Components
            </TabButton>
            <TabButton 
              isSelect={selectTopic === 'jsx'} onSelect={() => handleSelect('jsx')}>
                JSX
            </TabButton>
            <TabButton 
              isSelect={selectTopic === 'props'} onSelect={() => handleSelect('props')}>
                Props
            </TabButton>
            <TabButton 
              isSelect={selectTopic === 'state'} onSelect={() => handleSelect('state')}>
                State
            </TabButton>
          </menu>
          {tabContent}
        </section>
      </main>
    </Fragment>
  );
}

export default App;
