import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

function App() {
    return (
        <div className="w-[400px]">
            <Card>
                <CardHeader>
                    <CardTitle>WXT Extension</CardTitle>
                </CardHeader>
                <CardContent>
                    <Button className="w-full">
                        shadcn/ui ボタン
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}

export default App;