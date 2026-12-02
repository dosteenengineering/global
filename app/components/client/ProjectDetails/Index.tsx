import CtaSection from "../../common/CtaSection";
import InnerPageBanner from "../../common/InnerPageBanner";
import Main from "./Sections/Main";
import RelatedProjects from "./Sections/RelatedProjects";
import { ProjectItemProps, AllProjectData } from "./data";

const Index = ({ data, allProjectData }: { data: ProjectItemProps, allProjectData: AllProjectData }) => {

  // Sector is optional: a project without one has no related projects.
  const sectorId = data.firstSection.sector?._id;
  const isRelatedAvailable = !!sectorId && allProjectData.projects.some((project) => project._id !== data._id && project.firstSection.sector?._id === sectorId)
  const currentIndex = allProjectData.projects.findIndex((project) => project._id === data._id);
  const nextProject = allProjectData.projects[(currentIndex + 1) % allProjectData.projects.length];
  return (
    <>
      <InnerPageBanner title={data.firstSection.title} />
      <Main data={data} nextProject={nextProject} isRelatedAvailable={isRelatedAvailable}/>
      {
        isRelatedAvailable &&
        <RelatedProjects data={allProjectData} currentProject={data} />
      }
      <CtaSection
        {...allProjectData.lastSection}
        titleWidth="max-w-[22ch]"
        descriptionWidth="max-w-[70ch]"
      />
    </>
  );
};

export default Index;
