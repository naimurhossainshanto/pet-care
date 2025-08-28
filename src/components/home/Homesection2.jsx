import Cards from "./Cards";

const Homesection2 = () => {
  return (
    <div>
      {/* first div heading or peragrph er jono */}
      <div>
        <h1>Title here</h1>
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Molestias
          maxime aspernatur itaque excepturi dolore provident inventore aliquid,
          autem cumque corporis?
        </p>
      </div>

      {/* 2nd div img or services  */}
      {/* components a card.jsx asay edit koro */}
      <div>
        <Cards  
        title='Pet Care'
        desc='Lorem ipsum dolor, sit amet consectetur adipisicing elit.'
        />
         <Cards
         title='Pet Shop'
         desc='Lorem ipsum dolor, sit amet consectetur adipisicing elit.'
         />
          <Cards
          title='Pet Help'
          desc='Lorem ipsum dolor, sit amet consectetur adipisicing elit.'
          />
      </div>
      
    </div>
  );
};

export default Homesection2;
