import { useParams } from "react-router-dom";

export const Post = () => {
    const urlParams = useParams();
    console.log(urlParams.blogId);
    
    return (
        <div>
            <h1>Post</h1>
            <p>This is the post page.</p>
        </div>
    );
};
