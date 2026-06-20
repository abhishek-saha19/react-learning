// props:

- props are read-only data shared between components in the pair of key-value. parent component can send data to child component.
- propTypes is a mechanism to ensure that the datatype is correctly send [
  Creation of propTypes:
  before export default functionName write this

  functionName.propTypes = {
  key: PropTypes.type(say string or number),
  }

  and at the top write this:
  import PropTypes from "prop-types"

  it is considered good practice to create proptypes when working with props
  ]

- defaultProps - it is a default value to set incase the value is not provided [
  steps to create:
  write this before exporting:

  functionName.defaultProps = {
  key: "value",
  }
  ]

// hooks:
-- useState() - creates a stateful element and a setter to update it's value in virtual DOM and we use array destructuring to get the value and create the function <br />
example:- const [counter, setCounter] = useState(0);

-- onChange() - triggers a function everytime the value of input changes and primarily used in form elements for <input>, <textarea>, etc

-- useEffect() - side code which happens in case of some action (eg. component re-renders/ mounts/ value changes) <br />
  useEffect(function, [dependencies]) <br />
  useEffect(() => {}) -> runs after every re-renders <br />
  useEffect(() => {}, []) -> runs only on mounts <br />
  useEffect(() => {}, [value]) -> runs when value gets changed <br />

-- useContext() - allows sharing of values between different layers of components without passing props through each level. <br />
  // PROVIDER COMPONENT
  1. import {createContext} from 'react';
  2. export const MyContext = createContext();
  3. <MyContext.Provider value={value}>
        <Child />
     </MyContext.Provider>

  // CONSUMER COMPONENT
  1. import {useContext} from 'react';
  2. import {MyContext} from '{location}';
  3. const value = useContext(MyContext);

-- useRef() - doesn't re-renders when it's value changes and we use it when we want a component to "remember" some information but don't want it to trigger new renders. (eg. Accessing/ interacting with DOM elements, handling focus, animations and transitions, managing timers and intervals)