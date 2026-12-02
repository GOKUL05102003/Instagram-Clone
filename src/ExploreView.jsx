import PhotoGrid from "./PhotoGrid";

function ExploreView({ posts, likedPostIds, onOpenPostModal }) {
  return (
    <div className="pageContainer">
      <PhotoGrid
        posts={posts}
        likedPostIds={likedPostIds}
        onOpenPostModal={onOpenPostModal}
      />
    </div>
  );
}

export default ExploreView;
