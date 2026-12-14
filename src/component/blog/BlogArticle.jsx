import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import BlogBanner from '../../assets/blog/BlogBanner.png';

const articles = [
  {
    id: 1,
    title: 'Understanding SEO Difficulty Across Industries',
    text: 'Understanding SEO Difficulty Across Industries Search Engine Optimization (SEO) is a powerful tool for businesses, but not all industries have an equal playing field. Some industries face intense competition, strict regulations, or rapidly changing trends that make ranking on search engines much harder. If you’re a self- employed marketer or work',
    image: BlogBanner,
    footer: 'February 18, 2025 · No Comments',
    link: '#',
  },
  {
    id: 2,
    title: 'Understanding SEO Difficulty Across Industries',
    text: 'Understanding SEO Difficulty Across Industries Search Engine Optimization (SEO) is a powerful tool for businesses, but not all industries have an equal playing field. Some industries face intense competition, strict regulations, or rapidly changing trends that make ranking on search engines much harder. If you’re a self- employed marketer or work',
    image: BlogBanner,
    footer: 'February 18, 2025 · No Comments',
    link: '#',
  },
  {
    id: 3,
    title: 'Understanding SEO Difficulty Across Industries',
    text: 'Understanding SEO Difficulty Across Industries Search Engine Optimization (SEO) is a powerful tool for businesses, but not all industries have an equal playing field. Some industries face intense competition, strict regulations, or rapidly changing trends that make ranking on search engines much harder. If you’re a self- employed marketer or work',
    image: BlogBanner,
    footer: 'February 18, 2025 · No Comments',
    link: '#',
  },
  {
    id: 4,
    title: 'Understanding SEO Difficulty Across Industries',
    text: 'Understanding SEO Difficulty Across Industries Search Engine Optimization (SEO) is a powerful tool for businesses, but not all industries have an equal playing field. Some industries face intense competition, strict regulations, or rapidly changing trends that make ranking on search engines much harder. If you’re a self- employed marketer or work',
    image: BlogBanner,
    footer: 'February 18, 2025 · No Comments',
    link: '#',
  },
  {
    id: 5,
    title: 'Understanding SEO Difficulty Across Industries',
    text: 'Understanding SEO Difficulty Across Industries Search Engine Optimization (SEO) is a powerful tool for businesses, but not all industries have an equal playing field. Some industries face intense competition, strict regulations, or rapidly changing trends that make ranking on search engines much harder. If you’re a self- employed marketer or work',
    image: BlogBanner,
    footer: 'February 18, 2025 · No Comments',
    link: '#',
  },
  {
    id: 6,
    title: 'Understanding SEO Difficulty Across Industries',
    text: 'Understanding SEO Difficulty Across Industries Search Engine Optimization (SEO) is a powerful tool for businesses, but not all industries have an equal playing field. Some industries face intense competition, strict regulations, or rapidly changing trends that make ranking on search engines much harder. If you’re a self- employed marketer or work',
    image: BlogBanner,
    footer: 'February 18, 2025 · No Comments',
    link: '#',
  },
  {
    id: 7,
    title: 'Understanding SEO Difficulty Across Industries',
    text: 'Understanding SEO Difficulty Across Industries Search Engine Optimization (SEO) is a powerful tool for businesses, but not all industries have an equal playing field. Some industries face intense competition, strict regulations, or rapidly changing trends that make ranking on search engines much harder. If you’re a self- employed marketer or work',
    image: BlogBanner,
    footer: 'February 18, 2025 · No Comments',
    link: '#',
  },
  {
    id: 8,
    title: 'Understanding SEO Difficulty Across Industries',
    text: 'Understanding SEO Difficulty Across Industries Search Engine Optimization (SEO) is a powerful tool for businesses, but not all industries have an equal playing field. Some industries face intense competition, strict regulations, or rapidly changing trends that make ranking on search engines much harder. If you’re a self- employed marketer or work',
    image: BlogBanner,
    footer: 'February 18, 2025 · No Comments',
    link: '#',
  },
];

function BlogArticle() {
  return (
    <Container className="my-4 pb-5">
      <Row xs={1} md={2} className="g-5">
        {articles.map((item) => (
          <Col key={item.id}>
            <Card className="h-100">
              <Card.Img variant="top" src={item.image} />
              <Card.Body>
                <Card.Title>{item.title}</Card.Title>
                <Card.Text>{item.text}</Card.Text>
                <a href={item.link} className="text-success fw-semibold text-decoration-none">
                  Read more <span className="fs-5 ms-1">›</span>
                </a>
              </Card.Body>
              <Card.Footer className="bg-white text-muted py-3 px-4 article-footer">
                {item.footer}
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default BlogArticle;
