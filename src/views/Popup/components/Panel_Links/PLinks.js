import { Tab, Tabs } from "react-bootstrap";
import gcal from "../../assets/images/calendar.png";
import classwize from "../../assets/images/classwize.png";
import edupage from "../../assets/images/edupage.png";
import daybook from "../../assets/images/googledocs.png";
import canvas from "../../assets/images/icon-16.png";
import naplan from "../../assets/images/naplan.png";
import oac from "../../assets/images/oac.png";
import outlook from "../../assets/images/outlook.png";
import PAT from "../../assets/images/PAT.png";
import pcs from "../../assets/images/pcschool.png";

const STUDENT_LINKS = [
	{ name: "Canvas", url: "https://canvas.horizon.sa.edu.au", icon: canvas },
	{ name: "Outlook", url: "https://outlook.office365.com", icon: outlook },
	{
		name: "Open Access Student Links",
		url: "https://www.openaccess.edu.au/students/student-links",
		icon: oac,
	},
	{ name: "PAT Testing", url: "https://oars.acer.edu.au/8496", icon: PAT },
];

const TEACHER_LINKS_LEFT = [
	{ name: "Canvas", url: "https://canvas.horizon.sa.edu.au", icon: canvas },
	{ name: "Edupage", url: "https://horizoncs.edupage.org/", icon: edupage },
	{
		name: "TASS Admin",
		url: "https://horizon.sa.tass.cloud/tassweb/index.cfm",
		icon: pcs,
	},
	{ name: "TASS Kiosk", url: "https://horizon.sa.tass.cloud/kiosk", icon: pcs },
	{
		name: "Naplan Admin",
		url: "https://administration.assessform.edu.au/auth/login",
		icon: naplan,
	},
];

const TEACHER_LINKS_RIGHT = [
	{ name: "Google Calendar", url: "https://calendar.google.com/", icon: gcal },
	{ name: "Outlook", url: "https://outlook.office365.com", icon: outlook },
	{
		name: "Daybook",
		url: "https://docs.google.com/document/d/1Sgu-3RMNhVYSMuxpoOIR6PlLJXGbs1gcAgxFSVVkgh8/edit",
		icon: daybook,
	},
	{
		name: "Classwize Login",
		url: "https://classroom.au-1.familyzone.io/login",
		icon: classwize,
	},
];

const loadCustomLinks = (group) => {
	try {
		const links = JSON.parse(localStorage.getItem(`customLinks_${group}`) || "[]");
		return Array.isArray(links) ? links : [];
	} catch (e) {
		return [];
	}
};

// The whole row is the link: icon, label, padding and the empty space to the
// right all open the page, so a click anywhere on the row works.
const LinkRow = ({ name, url, icon }) => (
	<li className="list-group-item link-row">
		<a href={url} target="_blank" rel="noreferrer" title={name}>
			{icon ? (
				<img className="link-icon" src={icon} alt="" width="16" height="16" />
			) : (
				<span className="link-icon link-icon-custom" aria-hidden="true">
					🔗
				</span>
			)}
			<span className="link-label">{name}</span>
		</a>
	</li>
);

const CustomHeading = () => (
	<li className="list-group-item custom-links-heading">CUSTOM LINKS</li>
);

const PLinks = (props) => {
	return (
		<div className="col-6 pl-0">
			<Tabs defaultActiveKey={props.option} id="uncontrolled-tab-example">
				<Tab eventKey="Students" title="Students">
					<Student />
				</Tab>
				<Tab eventKey="Teachers" title="Teachers">
					<Teacher />
				</Tab>
				<Tab eventKey="wifi" title="Wi-Fi Help">
					<Wifi />
				</Tab>
			</Tabs>
		</div>
	);
};

const Student = () => {
	const customLinks = loadCustomLinks("Students");

	return (
		<ul className="list-group list-group-flush link-list">
			{STUDENT_LINKS.map((link) => (
				<LinkRow key={link.name} {...link} />
			))}
			{customLinks.length > 0 && <CustomHeading />}
			{customLinks.map((link) => (
				<LinkRow key={link.id} name={link.name} url={link.url} />
			))}
		</ul>
	);
};

const Teacher = () => {
	const customLinks = loadCustomLinks("Teachers");
	const half = Math.ceil(customLinks.length / 2);

	return (
		<>
			<div className="d-flex teacher-columns">
				<ul className="list-group list-group-flush link-list">
					{TEACHER_LINKS_LEFT.map((link) => (
						<LinkRow key={link.name} {...link} />
					))}
				</ul>
				<ul className="list-group list-group-flush link-list">
					{TEACHER_LINKS_RIGHT.map((link) => (
						<LinkRow key={link.name} {...link} />
					))}
				</ul>
			</div>
			{customLinks.length > 0 && (
				<>
					<ul className="list-group list-group-flush">
						<CustomHeading />
					</ul>
					<div className="d-flex teacher-columns">
						<ul className="list-group list-group-flush link-list">
							{customLinks.slice(0, half).map((link) => (
								<LinkRow key={link.id} name={link.name} url={link.url} />
							))}
						</ul>
						<ul className="list-group list-group-flush link-list">
							{customLinks.slice(half).map((link) => (
								<LinkRow key={link.id} name={link.name} url={link.url} />
							))}
						</ul>
					</div>
				</>
			)}
		</>
	);
};

const Wifi = () => {
	return (
		<div
			className="details pt-3"
			style={{ fontWeight: 300, fontSize: "12px" }}
		>
			<ul>
				<li style={{ marginBottom: "8px" }}>
					Connect to Wi-Fi
					<ul className="pt-2">
						<li style={{ marginBottom: "8px" }} className="mb-1">
							Wi-Fi: <span>HCS-Connect</span>
						</li>
						<li style={{ marginBottom: "8px" }} className="mb-1">
							Wi-Fi Clare: <span>HCSC-Connect</span>
						</li>
						<li className="mb-1">
							Password:{" "}
							<span>Horizon{new Date().getFullYear()}!</span>
						</li>
					</ul>
				</li>
				<li style={{ marginBottom: "8px" }}>
					Visit{" "}
					<a
						href="https://login.linewize.net/"
						rel="noreferrer"
						target="_blank"
					>
						Linewize Login
					</a>{" "}
					to sign into network
				</li>
			</ul>
			<p>
				If you still experience problems, please visit IT Office for
				help.
			</p>
		</div>
	);
};

export default PLinks;
