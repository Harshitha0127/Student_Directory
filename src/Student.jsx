import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import picture from "./Picture.png";

function Student(props) {
  return (
    <>
      <Card className="cards">
        <img className="profile_img" src={picture} alt="Profile" />

        <Typography variant="h5">{props.name}</Typography>

        <Typography variant="body1">{props.branch}</Typography>

        <Typography variant="body2">{props.year}</Typography>
      </Card>
    </>
  );
}

export default Student;
