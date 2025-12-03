import EmailGeneratorForm from "@/app/components/emailGeneratorform";
import { Container } from "@mui/material";

export default function EmailPage(){
    return (
    <Container>
    <div className="row mt-3">
        <div className="col-md-2">
            <input type="text"  placeholder=""/>
        </div>
        <div className="col-md-8">
            <h2>Gestion des emails</h2>
        </div>
        <div className="col-md-2">
            <button className="btn btn-success">New Email</button>
        </div>
    </div>
    <hr />
    <div className="row">
        <div className="col-md-9">
        <EmailGeneratorForm/>
        </div>
        <div className="col-md-3">
            <div className="card">
                <h4>historique</h4>
            </div>
        </div>
    </div>
    </Container>);
}