//Components
import Attributes from "./component/atrributes";
import Structure from "./component/structure";

const OperatorManual = () => {
  return (
    <main className="flex w-full h-[70dvh] ">
      <div className="flex-1/2">
        <Structure />
      </div>
      <div className="flex-1/2">
        <Attributes />
      </div>
    </main>
  );
}

export default OperatorManual;
