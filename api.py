from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db, Score
from pydantic import BaseModel, Field
from typing import List

router = APIRouter()

# 请求模型
class ScoreRequest(BaseModel):
    name: str
    politics: int = Field(..., ge=0, le=100, description="政治分数，范围0-100")
    english: int = Field(..., ge=0, le=100, description="英语分数，范围0-100")
    pro_course_1: int = Field(..., ge=0, le=150, description="专业课1分数，范围0-150")
    pro_course_2: int = Field(..., ge=0, le=150, description="专业课2分数，范围0-150")

# 响应模型
class ScoreResponse(BaseModel):
    id: int
    name: str
    politics: int
    english: int
    pro_course_1: int
    pro_course_2: int
    total: int
    rank: int

class RankResponse(BaseModel):
    id: int
    name: str
    total: int
    rank: int

class StatsResponse(BaseModel):
    total_count: int

# 提交成绩API
@router.post("/score", response_model=ScoreResponse)
async def submit_score(score_data: ScoreRequest, db: Session = Depends(get_db)):
    print(f"Received score data: {score_data.dict()}")
    # 计算总分
    total = score_data.politics + score_data.english + score_data.pro_course_1 + score_data.pro_course_2
    
    # 创建成绩记录
    db_score = Score(
        name=score_data.name,
        subject1=score_data.politics,
        subject2=score_data.english,
        subject3=score_data.pro_course_1,
        subject4=score_data.pro_course_2,
        total=total
    )
    
    # 保存到数据库
    db.add(db_score)
    db.commit()
    db.refresh(db_score)
    
    # 计算排名
    rank = db.query(Score).filter(Score.total > total).count() + 1
    
    # 返回响应
    return ScoreResponse(
        id=db_score.id,
        name=db_score.name,
        politics=db_score.subject1,
        english=db_score.subject2,
        pro_course_1=db_score.subject3,
        pro_course_2=db_score.subject4,
        total=db_score.total,
        rank=rank
    )

# 获取排名榜单API
@router.get("/rank", response_model=List[RankResponse])
async def get_rank(db: Session = Depends(get_db)):
    # 获取所有成绩，按总分降序排序
    scores = db.query(Score).order_by(Score.total.desc()).all()
    
    # 构建排名响应
    rank_list = []
    for i, score in enumerate(scores, 1):
        rank_list.append(RankResponse(
            id=score.id,
            name=score.name,
            total=score.total,
            rank=i
        ))
    
    return rank_list

# 获取统计数据API
@router.get("/stats", response_model=StatsResponse)
async def get_stats(db: Session = Depends(get_db)):
    # 获取总人数
    total_count = db.query(Score).count()
    
    return StatsResponse(total_count=total_count)
