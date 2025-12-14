import { Router } from 'express';
import { authGuard } from '../middleware/auth.guard';
import { DesignController } from '../controllers/design.controller';

const router = Router();
const designController = new DesignController();

router.get('/patterns', designController.patternsList);
router.get('/topics', designController.topics);
router.get('/topic/:topicId', designController.topicById);
router.get('/topic/uri/:uri', designController.topicByUri);
router.get('/topicDetails/:topicId', designController.sections);
// router.get('/principles', designController.principlesList);

export default router;
