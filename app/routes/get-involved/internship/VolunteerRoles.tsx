import { MdGavel, MdManageAccounts } from "react-icons/md";
import { FaUsers, FaRegNewspaper } from "react-icons/fa";
import { IoWomanSharp } from "react-icons/io5";
import IconCard_v2 from "~/src/components/cards/IconCard_v2";
import SectionHeader from "~/src/components/SectionHeader";
import Container from "~/src/components/Container";

export const data = [
  {
    id: "v1",
    title: "Community Volunteer",
    desc: "Take part in awareness drives, field visits, and rural outreach programs to support on-ground impact.",
    icon: <FaUsers />,
  },
  {
    id: "v2",
    title: "Legal Awareness Assistant",
    desc: "Assist the legal literacy team in organizing camps, preparing materials, and supporting community sessions.",
    icon: <MdGavel />,
  },
  {
    id: "v3",
    title: "Youth Coordinator",
    desc: "Lead school and college-based programs, engage youth groups, and promote civic responsibility.",
    icon: <MdManageAccounts />,
  },
  {
    id: "v4",
    title: "Media & Communications Volunteer",
    desc: "Support social media, photography, video documentation, and storytelling for field activities.",
    icon: <FaRegNewspaper />,
  },
  {
    id: "v5",
    title: "Women Empowerment Volunteer",
    desc: "Assist in workshops focused on women’s rights, skill training, health awareness, and leadership.",
    icon: <IoWomanSharp />,
  },
];

export default function VolunteerRoles() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Volunteer Roles",
        }}
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        {data.map((item) => (
          <IconCard_v2 key={item.id} data={item} className="bg-light" />
        ))}
      </div>
    </Container>
  );
}
