import * as React from 'react'
import Layout from '../components/layout'
import { graphql, Link } from 'gatsby'
import {
  navLinkText
   } from '../components/layout.module.css'

const mdxContext = require.context('../../blogs', true, /\.mdx$/)
const postComponents = Object.fromEntries(
  mdxContext.keys().map(key => [key.replace(/^\.\//, ''), mdxContext(key).default])
)

const Page = ({ data }) => {

  return (
    <Layout title="Blog">
        {
        data.allMdx.nodes.map(node => {
          const Post = postComponents[node.parent.relativePath]
          return (
          <div>
          <article key={node.id}>
            <h2>{node.frontmatter.title}</h2>
            <h3><b>By Ashar Farooq</b></h3>
            <i><strong>Posted:</strong> {node.frontmatter.date}</i>
            {Post && <Post />}
             {/* <Link state={{ content: node.body, title: node.frontmatter.title, date:node.frontmatter.date }} className={navLinkText} to="/blogs/post">Read Blog Post</Link> */}
          </article>
          <br/>
          <br/>
          </div>
          )
        })
      }
    </Layout>
  )
}

export const query = graphql`
  query {
    allMdx(sort: {frontmatter: {date: DESC}}) {
      nodes {
        frontmatter {
         title
         date
        }
        id
        parent {
          ... on File {
            relativePath
          }
        }
      }
    }
  }`

export default Page

