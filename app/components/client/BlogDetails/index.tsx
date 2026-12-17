import InnerPageBanner from "../../common/InnerPageBanner";
import { AllBlogData, BlogItem } from "../Blog/data";
import { banner, RelatedArticlesData } from "./data";
import BlogContent from "./sections/BlogContent";
import RelatedBlogs from "./sections/RelatedBlogs";

const Index = ({data,allBlogData}:{data:BlogItem,allBlogData:AllBlogData}) => {

  return ( 
    <>
        <InnerPageBanner 
        titleMaxWidth="max-w-full 2xl:max-w-[30ch] 3xl:max-w-[1629px]" 
        descriptionMaxWidth="max-w-[94%] 3xl:max-w-[1395px]" 
        title={data.title}
        // The post banner shows the cover image; posts without one fall back to the thumbnail.
        image={data.coverImage || data.thumbnail}
        imageAlt={data.coverImage ? data.coverImageAlt : data.thumbnailAlt}
        publishedDate={data.date}
        />
        <BlogContent data={data}/>
        <RelatedBlogs data={allBlogData} />
    </>
   );
}
 
export default Index;