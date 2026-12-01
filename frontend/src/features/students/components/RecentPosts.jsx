import PostCard from '../../posts/components/PostCard'
import { useTranslation } from '../../../context/PreferencesContext'

function RecentPosts({ posts = [], onPostDeleted }) {
  const t = useTranslation()
  if (posts.length === 0) return null

  return (
    <section aria-labelledby="recent-posts-heading" className="min-w-0">
      <div className="mb-5 flex items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">{t('Campus feed')}</p>
          <h2 id="recent-posts-heading" className="mt-1 text-[19px] font-bold tracking-tight text-slate-950 sm:text-[21px]">{t('Latest announcements')}</h2>
        </div>
      </div>

      <div className="space-y-5">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onDeleted={onPostDeleted}
          />
        ))}
      </div>
    </section>
  )
}

export default RecentPosts
