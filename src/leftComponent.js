import "./App.css";
export default function LeftComponent({ postName='No title', postBody='No Content' }) {
  return (
    <div className="border-globale">
      <div className="border1">
        <h4>{postName}</h4>
      </div>
      <div className="border2">
        <p>{postBody}</p>
      </div>
    </div>
  );
}
