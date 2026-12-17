import { getTestExecutionId } from '../../configuration';

export default function globalSetup(): void {
    console.log(`[api-tests] execution ${getTestExecutionId()}`);
}